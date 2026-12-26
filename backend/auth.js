const { createHmac, randomBytes, scryptSync, timingSafeEqual } = require("crypto");
const { Schema, model } = require("mongoose");
const router = require("express").Router();

const User = model("user", new Schema({
  name: String,
  email: { type: String, unique: true },
  salt: String,
  hash: String,
}));

const hashOf = (password, salt) => scryptSync(password, salt, 64);

const sign = (data) =>
  createHmac("sha256", process.env.TOKEN_SECRET).update(data).digest("base64url");

const makeToken = (id) => {
  const data = id + "." + (Date.now() + 24 * 60 * 60 * 1000);
  return data + "." + sign(data);
};

const requireLogin = (req, res, next) => {
  const [id, expires, sig] = String(req.headers.authorization || "").replace("Bearer ", "").split(".");
  const good = sig && process.env.TOKEN_SECRET && Number(expires) > Date.now() &&
    Buffer.from(sig).length === 43 &&
    timingSafeEqual(Buffer.from(sig), Buffer.from(sign(id + "." + expires)));
  if (!good) return res.status(401).json({ message: "Please log in." });
  req.userId = id;
  next();
};

router.post("/signup", async (req, res) => {
  const { name, password } = req.body;
  const email = String(req.body.email || "").trim().toLowerCase();
  if (!name || !email || String(password || "").length < 8)
    return res.status(400).json({ message: "Fill all fields (password 8+ characters)." });
  if (await User.findOne({ email }))
    return res.status(409).json({ message: "Email already registered. Please log in." });
  const salt = randomBytes(16).toString("hex");
  await User.create({ name, email, salt, hash: hashOf(String(password), salt).toString("hex") });
  res.status(201).json({ message: "Account created. You can log in now." });
});

router.post("/login", async (req, res) => {
  const email = String(req.body.email || "").trim().toLowerCase();
  const user = await User.findOne({ email });
  const ok = user && timingSafeEqual(Buffer.from(user.hash, "hex"),
    hashOf(String(req.body.password || ""), user.salt));
  if (!ok) return res.status(401).json({ message: "Wrong email or password." });
  res.json({ message: "Welcome, " + user.name + "!", name: user.name, token: makeToken(user.id) });
});

module.exports = { router, requireLogin };
