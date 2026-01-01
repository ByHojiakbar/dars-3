const fs = require("node:fs/promises");
const path = require("path");

async function writeFile(fileName, data) {
  await fs.writeFile(
    path.join(process.cwd(), "db", fileName),
    JSON.stringify(data, null, 4)
  );
  console.log("Muvaffaqiyatli qo‘shildi");
}

module.exports = writeFile;
