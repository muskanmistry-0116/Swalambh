const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running 🚀");
});

// Example API
app.post("/scan", (req, res) => {
  const item = req.body.item;

  res.json({
    message: "Item scanned successfully",
    item: item,
    harmful_material: "Lead",
    recycle_method: "Send to authorized recycler"
  });
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});