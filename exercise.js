const basket = [
  { id: 1, name: "laptap", price: 5000000 },
  { id: 2, name: "phone", price: 3000000 },
  { id: 3, name: "milk", price: 35000 },
  { id: 4, name: "water", price: 6000 },
  { id: 5, name: "colpad", price: 400000 },
  { id: 6, name: "pencil", price: 9000 },
];

let postCost = 0;
let sum = 0;
basket.map(function (product) {
  if (product.price < 100000) {
    postCost += 1000;
  }
  sum += product.price;
});
const totalePrice = sum + postCost;

console.log("Total price = " + totalePrice);
