import React, { useState, useContext } from "react";
import { Link } from "react-router-dom";

import axios from "axios";

import { watchlist } from "../data/data";
import GeneralContext from "./GeneralContext";

import "./BuyActionWindow.css";

const BuyActionWindow = ({ uid, mode }) => {
  const { closeBuyWindow } = useContext(GeneralContext);
  const [stockQuantity, setStockQuantity] = useState(1);
  const stockPrice = watchlist.find((s) => s.name === uid)?.price || 0;

  const handleBuyClick = async () => {
    if (Number(stockQuantity) <= 0 || Number(stockPrice) <= 0) {
      alert("Enter a quantity and price above 0");
      return;
    }
    try {
      await axios.post("https://zerodha-backend-arwu.onrender.com/newOrder", {
        name: uid,
        qty: Number(stockQuantity),
        price: Number(stockPrice),
        mode,
      });
      closeBuyWindow();
    } catch (err) {
      alert(err.response?.data?.message || "Order failed. Please try again.");
    }
  };

  const handleCancelClick = closeBuyWindow;

  return (
    <div className="container" id="buy-window" draggable="true">
      <div className="regular-order">
        <div className="inputs">
          <fieldset>
            <legend>Qty.</legend>
            <input
              type="number"
              name="qty"
              id="qty"
              onChange={(e) => setStockQuantity(e.target.value)}
              value={stockQuantity}
            />
          </fieldset>
          <fieldset>
            <legend>Price</legend>
            <input
              type="number"
              name="price"
              id="price"
              step="0.05"
              readOnly
              value={stockPrice}
            />
          </fieldset>
        </div>
      </div>

      <div className="buttons">
        <span>{mode} {uid}: ₹{(stockQuantity * stockPrice).toFixed(2)}</span>
        <div>
          <Link className="btn btn-blue" onClick={handleBuyClick}>
            {mode === "BUY" ? "Buy" : "Sell"}
          </Link>
          <Link to="" className="btn btn-grey" onClick={handleCancelClick}>
            Cancel
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BuyActionWindow;
