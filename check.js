const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const dataPath = path.join(__dirname, "data.txt");
const data = fs.readFileSync(dataPath, "utf8").trim();
const hash = crypto.createHash("sha256").update(data).digest("hex");

console.log(hash.slice(0, 12).toUpperCase());
