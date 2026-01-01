const fs = require("node:fs/promises");
const path = require("path");

async function readFile(fileName) {
  const data = await fs.readFile(
    path.join(process.cwd(), "db", fileName),
    "utf-8"
  );
  return JSON.parse(data);
}

module.exports = readFile;
