const test = require("node:test");
const assert = require("node:assert/strict");

const {
  products,
  addProduct,
  getProductById,
  deleteProduct,
  searchProducts,
  sortProducts,
  getAvailableProducts,
} = require("./02-products.js");

// 1. افزودن محصول
test("Add product", () => {
  const product = {
    id: 6,
    name: "Monitor",
    price: 5000,
    stock: 10,
    isActive: true,
  };

  addProduct(product);

  assert.equal(getProductById(6).name, "Monitor");

  deleteProduct(products.findIndex((p) => p.id === 6));
});

// 2. جست‌وجوی محصول با شناسه
test("Find product by ID", () => {
  const product = getProductById(1);

  assert.equal(product.name, "Laptop");
});

// 3. جست‌وجوی محصول با نام
test("Search product by name", () => {
  const result = searchProducts("Mouse");

  assert.equal(result.length, 1);
  assert.equal(result[0].name, "Mouse");
});

// 4. مرتب‌سازی محصولات
test("Sort products by price", () => {
  const result = sortProducts();

  assert.ok(result[0].price <= result[1].price);
});

// 5. دریافت محصولات فعال و موجود
test("Get available products", () => {
  const result = getAvailableProducts();

  assert.ok(result.every((product) => product.isActive && product.stock > 0));
});

// 6. حذف محصول
test("Delete product", () => {
  const product = {
    id: 7,
    name: "Tablet",
    price: 10000,
    stock: 3,
    isActive: true,
  };

  addProduct(product);

  const index = products.findIndex((p) => p.id === 7);

  deleteProduct(index);

  assert.equal(getProductById(7), undefined);
});

//--------------------------------------------------------

const {
  customers,
  addCustomer,
  getCustomerById,
  searchCustomers,
  getVIPCustomers,
  getCustomerCity,
} = require("./03-customers.js");

// 7. افزودن مشتری
test("Add customer", () => {
  const customer = {
    id: 104,
    name: "Mohammad",
    email: "mohammad@example.com",
    isVIP: false,
  };

  addCustomer(customer);

  assert.equal(getCustomerById(104).name, "Mohammad");

  customers.pop();
});

// 8. جست‌وجوی مشتری با شناسه
test("Find customer by ID", () => {
  assert.equal(getCustomerById(101).name, "Ali");
});

// 9. جست‌وجوی مشتری با نام
test("Search customer by name", () => {
  const result = searchCustomers("Ali");

  assert.equal(result.length, 1);
});

// 10. دریافت مشتریان VIP
test("Get VIP customers", () => {
  const result = getVIPCustomers();

  assert.ok(result.every((customer) => customer.isVIP));
});

// 11. دریافت شهر مشتری
test("Get customer city", () => {
  assert.equal(getCustomerCity(getCustomerById(101)), "Tehran");
});

// 12. مشتری بدون آدرس
test("Get unknown city", () => {
  assert.equal(getCustomerCity(getCustomerById(102)), "Unknown");
});
