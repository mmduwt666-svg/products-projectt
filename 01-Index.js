const products = require("./products.js");
const customers = require("./customers.js");
const orders = require("./orders.js");

const orderRequest = {
  customerId: 102,
  items: [
    { productId: 2, quantity: 2 },
    { productId: 3, quantity: 1 },
  ],
};

console.log(products);
console.log(customers);
console.log(orders);
console.log(orderRequest);
