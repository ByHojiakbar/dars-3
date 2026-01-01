const getProducts = require("./product/getProducts");

const arg = process.argv[2];

if (arg === "1") {
  console.log("Telefonlar:");
  getProducts(1);
} else if (arg === "2") {
  console.log("Noutbuklar:");
  getProducts(2);
} else {
  console.log("Buyruq noto‘g‘ri!");
  console.log("1 → Telefonlar");
  console.log("2 → Noutbuklar");
}
