const readFile = require("../utils/readFile");

async function getProducts(categoryId) {
  const products = await readFile("products.json");

  const filtered = products.filter(
    p => p.categoryId === categoryId
  );

  
  const result = {};

  for (let p of filtered) {
    if (result[p.name]) {
      result[p.name]++;
    } else {
      result[p.name] = 1;
    }
  }

  
  for (let name in result) {
    console.log(`${name} (${result[name]} ta)`);
  }
}

module.exports = getProducts;
