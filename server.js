
const express = require("express");
const bodyParser = require("body-parser");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 5000;

app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/login", (req, res) => {
  const { username, password } = req.body;
  const ip = req.ip;
  const time = new Date().toISOString();

  // LAB ONLY — logs locaux (comptes factices)
  const line = `[${time}] IP=${ip} USER=${username} PASS=${password}\n`;
  fs.appendFileSync("lab_logs.txt", line);

  res.send("LAB OK — données reçues (voir lab_logs.txt)");
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`LAB en LAN sur http://0.0.0.0:${PORT}`);
});
