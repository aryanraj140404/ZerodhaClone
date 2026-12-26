require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const cors = require("cors");

const { HoldingsModel } = require("./model/HoldingsModel");

const { PositionsModel } = require("./model/PositionsModel");
const { OrdersModel } = require("./model/OrdersModel");

const PRICES = require("./prices");
const PORT = process.env.PORT || 3002;
const uri = process.env.MONGO_URL;

const app = express();

app.use(cors());
app.use(bodyParser.json());
const { router, requireLogin } = require("./auth");
app.use(router);

// A user's holdings are worked out from that user's own orders.
const holdingsOf = async (userId) => {
  const orders = await OrdersModel.find({ userId }).sort({ _id: 1 });
  const held = {};
  for (const { name, qty, price, mode } of orders) {
    const h = held[name] || (held[name] = { name, qty: 0, avg: 0, last: price });
    h.last = price;
    if (mode === "BUY") {
      h.avg = (h.avg * h.qty + price * qty) / (h.qty + qty);
      h.qty += qty;
    } else {
      h.qty -= qty;
      if (h.qty <= 0) Object.assign(h, { qty: 0, avg: 0 });
    }
  }
  return Object.values(held).filter((h) => h.qty > 0);
};

// Every account starts with practice money; buys spend it, sells add it back.
const OPENING = 100000;
const cashOf = async (userId) => {
  const orders = await OrdersModel.find({ userId });
  return orders.reduce((t, o) => t + (o.mode === "BUY" ? -1 : 1) * o.qty * o.price, OPENING);
};

app.get("/funds", requireLogin, async (req, res) => {
  const held = await holdingsOf(req.userId);
  res.json({
    opening: OPENING,
    cash: await cashOf(req.userId),
    used: held.reduce((t, h) => t + h.avg * h.qty, 0),
  });
});

app.get("/allHoldings", requireLogin, async (req, res) => {
  const held = await holdingsOf(req.userId);
  res.json(
    held.map(({ last, ...h }) => {
      const m = PRICES[h.name];
      const price = m ? m.price : last;
      const change = ((price - h.avg) / h.avg) * 100;
      return { ...h, price, net: change.toFixed(2) + "%", day: m ? m.day : "0.00%" };
    })
  );
});

// Positions are today's trades (India time), netted for each stock.
app.get("/allPositions", requireLogin, async (req, res) => {
  const IST = 5.5 * 60 * 60 * 1000;
  const DAY = 24 * 60 * 60 * 1000;
  const start = Math.floor((Date.now() + IST) / DAY) * DAY - IST;
  const orders = await OrdersModel.find({ userId: req.userId });
  const today = {};
  for (const o of orders.filter((x) => x._id.getTimestamp() >= start)) {
    const t = today[o.name] || (today[o.name] = { BUY: [0, 0], SELL: [0, 0] });
    t[o.mode][0] += o.qty;
    t[o.mode][1] += o.qty * o.price;
  }
  res.json(
    Object.entries(today).flatMap(([name, { BUY, SELL }]) => {
      const qty = BUY[0] - SELL[0];
      if (!qty) return [];
      const [q, value] = qty > 0 ? BUY : SELL;
      const avg = value / q;
      const m = PRICES[name] || { price: avg, day: "0.00%" };
      return [{ product: "CNC", name, qty, avg, price: m.price, day: m.day }];
    })
  );
});

app.get("/allOrders", requireLogin, async (req, res) => {
  const allOrders = await OrdersModel.find({ userId: req.userId }).sort({ _id: -1 });
  res.json(allOrders);
});

app.post("/newOrder", requireLogin, async (req, res) => {
  const { name, mode } = req.body;
  const qty = Number(req.body.qty);
  const price = Number(req.body.price);
  if (!name || !["BUY", "SELL"].includes(mode) || !Number.isInteger(qty) || qty <= 0 || !(price > 0))
    return res.status(400).json({ message: "Enter a whole quantity and a price above 0." });

  if (!PRICES[name] || price !== PRICES[name].price)
    return res.status(400).json({ message: "Orders must use the current price. Refresh the page." });

  if (mode === "SELL") {
    const h = (await holdingsOf(req.userId)).find((x) => x.name === name);
    if (!h || h.qty < qty)
      return res.status(400).json({ message: `You only own ${h ? h.qty : 0} of ${name}.` });
  }

  if (mode === "BUY" && qty * price > (await cashOf(req.userId)))
    return res.status(400).json({ message: "Not enough funds for this order." });

  await OrdersModel.create({ userId: req.userId, name, qty, price, mode });
  res.send("Order saved!");
});

mongoose
  .connect(uri, {
    family: 4,
  })
  .then(() => {
    console.log("DB started!");
  })
  .catch((err) => {
    console.log("DB connection error:", err);
  });

app.listen(PORT, () => {
  console.log("App started!");
});