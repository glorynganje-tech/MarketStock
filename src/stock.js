const products = [
{ name: "Rice (50 kg bag)", qty: 6, minQty: 2, buy: 21000, sell: 23500 },
{ name: "Rice (50 kg bag)", qty: 5, minQty: 2, buy: 21000, sell: 23500 },
{ name: "Groundnut oil (1 L)", qty: 1, minQty: 6, buy: 1100, sell: 1300 },
{ name: "Sugar (1 kg)", qty: 0, minQty: 5, buy: 750, sell: 900 },
{ name: "Maggi cubes (packet)", qty: 30, minQty: 10, buy: 900, sell: 1000
}, ];

const lowStock = products.filter((p) => p.qty < p.minQty);
console.log("Products to restock:");

for (const p of lowStock) {
console.log(`- ${p.name}: ${p.qty} left`); } 

const stockValue = products.reduce((total, p) => total + p.qty * p.buy, 0);
console.log(`Stock value at buying price: ${stockValue} XAF`);

function profitPerUnit(product) {
  return product.sell - product.buy;
}

const highestProfitProduct = products.reduce((maxProduct, p) => {
  return profitPerUnit(p) > profitPerUnit(maxProduct) ? p : maxProduct;
}, products[0]);

console.log(`Product with highest profit per unit: ${highestProfitProduct.name} (Profit: ${profitPerUnit(highestProfitProduct)} XAF)`);

const zeroStock = products.filter((p) => p.qty === 0);
console.log("Products with zero stock:");
for (const p of zeroStock) {
  console.log(`- ${p.name}`);
}

const stockValueAtsellingPrice = products.reduce((total, p) => total + p.qty * p.sell, 0);
console.log(`Stock value at selling price: ${stockValueAtsellingPrice} XAF`);
