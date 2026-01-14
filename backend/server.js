const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connection Middleware
app.use(async (req, res, next) => {
  if (mongoose.connection.readyState === 0) {
    try {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("MongoDB connected");
    } catch (err) {
      console.log(err);
    }
  }
  next();
});

// Schema & Model
const transactionSchema = new mongoose.Schema({
  text: String,
  amount: Number,
  date: { type: Date, default: Date.now },
});

const Transaction = mongoose.model("Transaction", transactionSchema);

// Routes
// Get all transactions
app.get("/api/transactions", async (req, res) => {
  const transactions = await Transaction.find().sort({ date: -1 });
  res.json(transactions);
});

// Add transaction
app.post("/api/transactions", async (req, res) => {
  const { text, amount } = req.body;
  const transaction = new Transaction({ text, amount });
  await transaction.save();
  res.json(transaction);
});

// Delete transaction
app.delete("/api/transactions/:id", async (req, res) => {
  await Transaction.findByIdAndDelete(req.params.id);
  res.json({ message: "Transaction deleted" });
});

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send("Express on Vercel");
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

module.exports = app;
