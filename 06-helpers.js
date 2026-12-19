//تولید شناسه
function createIdGenerator(start) {
  let id = start;

  return function () {
    return id++;
  };
}

const nextOrderId = createIdGenerator(1);
const nextProductId = createIdGenerator(100);

console.log(nextOrderId());
console.log(nextOrderId());
console.log(nextProductId());
console.log(nextOrderId());
console.log(nextProductId());

//کلاس‌های خطای اختصاصی
class AppError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

class ValidationError extends AppError {}

class NotFoundError extends AppError {}

class InsufficientStockError extends AppError {}

//مدیریت Reference و Mutation
function getOrderSnapshot(id) {
  let order = getOrderById(id);

  return structuredClone(order);
}

//سینتکس مدرن JavaScript

// 1 Arrow Function
const getNames = () => products.map((p) => p.name);
// 2 Template Literal
function showProduct(product) {
  return `${product.name} - ${product.price}`;
}
// 3 Destructuring
function getProductInfo(product) {
  const { name, price } = product;

  return `${name} - ${price}`;
}
// 4 Spread
let newProducts = [...products];

// 5 Rest
function sum(...prices) {
  let total = 0;

  for (let price of prices) {
    total += price;
  }

  return total;
}
// 6 Default Parameter
function getProducts(category = "electronics") {
  return products.filter((p) => p.category === category);
}

// 7 Optional Chaining و Nullish Coalescin
function getCustomerCity(customer) {
  return customer.address?.city ?? "Unknown";
}
// 8 Map
let productMap = new Map();

for (let p of products) {
  productMap.set(p.id, p);
}

console.log(productMap.get(2));
// 9 Set
function getUniqueCategories() {
  return [...new Set(products.map((p) => p.category))];
}
