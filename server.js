const express = require("express");

const app = express();

app.get("/", (req, res) => {
  res.send("MSone Malayalam Subtitle Addon is Running!");
});

const PORT = 7000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});