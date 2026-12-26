const { randomBytes, scryptSync, timingSafeEqual } = require("crypto");
const { Schema, model } = require("mongoose");
const router = require("express").Router();

const User = model("user", new Schema({
  name: String,
  email: { type: String, unique: true },
  salt: String,
  hash: String,
}));

const hashOf = (password, salt) => scryptSync(password, salt, 64);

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
  res.json({ message: "Welcome, " + user.name + "!" });
});

module.exports = router;
