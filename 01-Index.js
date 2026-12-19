const products = require("./02-products.js");
const customers = require("./03-customers.js");
const orders = require("./04-orders.js");
const reports = require("./05-reports.js");
const helpers = require("./06-helpers.js");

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
