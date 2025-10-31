
// index.js
const express = require("express");
const bodyParser = require("body-parser");
const app = express();

app.use(bodyParser.json());

// Endpoint webhook nhận dữ liệu từ Zalo
app.post("/webhook", (req, res) => {
  console.log("Dữ liệu nhận từ Zalo:", req.body);
  res.status(200).send("Webhook received!");
});

// Kiểm tra server hoạt động
app.get("/", (req, res) => {
  res.send("Zalo Webhook Server đang chạy ngon lành!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server chạy ở cổng ${PORT}`));
