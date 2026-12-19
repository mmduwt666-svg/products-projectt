const products = [
  {
    id: 1,
    name: "Laptop",
    category: "electronics",
    price: 50000,
    stock: 5,
    isActive: true,
  },

  {
    id: 2,
    name: "Mouse",
    category: "electronics",
    price: 800,
    stock: 20,
    isActive: true,
  },

  {
    id: 3,
    name: "Keyboard",
    category: "electronics",
    price: 1500,
    stock: 10,
    isActive: true,
  },

  {
    id: 4,
    name: "Notebook",
    category: "stationery",
    price: 200,
    stock: 0,
    isActive: true,
  },

  {
    id: 5,
    name: "Pen",
    category: "stationery",
    price: 50,
    stock: 100,
    isActive: false,
  },
];

//------------------------------------------------------

// افزودن محصول
function addProduct(product) {
  products.push(product);
  return product;
}
// جست و جو کردن
function getProductById(id) {
  const product = products.find((p) => p.id === id);
  return product;
}

//ویرایش‌ ‌حذف‌ محصول
function deleteProduct(index) {
  products.splice(index, 1);
}

// فیلتر
console.log(products);

function searchProducts(name) {
  return products.filter((p) => p.name === name);
}

// مرتب‌سازی
function sortProducts() {
  return [...products].sort((a, b) => a.price - b.price);
}

//محصولات فعال AI
function getAvailableProducts() {
  return products.filter((p) => p.isActive && p.stock > 0);
}

module.exports = {
  products,
  addProduct,
  getProductById,
  deleteProduct,
  searchProducts,
  sortProducts,
  getAvailableProducts,
};
console.log("Products loaded");
