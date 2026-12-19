const products = require("./products.js");
const orders = require("./orders.js");

//مجموع درآمد
function getTotalRevenue() {
  let total = 0;

  for (let order of orders) {
    if (order.status === "completed") {
      total += order.total;
    }
  }

  return total;
}
//تعداد کل سفارش
function getTotalOrders() {
  return orders.length;
}

// تعداد کل سفارش بر اساس وضعیت
function getOrdersByStatus(status) {
  return orders.filter((o) => o.status === status).length;
}

// برفروش ترین محصول
function getTopSellingProduct() {
  let sales = {};

  for (let order of orders) {
    if (order.status === "completed") {
      for (let item of order.items) {
        let id = item.productId;
        sales[id] = (sales[id] || 0) + item.quantity;
      }
    }
  }

  return sales;
}

//محصولات با موجودی کم
function getLowStock() {
  return products.filter((p) => p.isActive && p.stock < 5);
}

//محصولات بدون موجودی
function getOutOfStock() {
  return products.filter((p) => p.isActive && p.stock === 0);
}
//گزارش دسته‌بندی محصولات
function getCategoryReport(category) {
  let count = 0;
  let total = 0;

  for (let p of products) {
    if (p.category === category) {
      count++;
      total += p.price * p.stock;
    }
  }

  return { count, total };
}
//میانگین مبلغ سفارش‌ها
function getAverageOrderValue() {
  let completed = orders.filter((o) => o.status === "completed");

  if (completed.length === 0) {
    return 0;
  }

  return getTotalRevenue() / completed.length;
}

//دسته‌بندی‌های بدون تکرار
function getUniqueCategories() {
  let categories = products.map((p) => p.category);

  return [...new Set(categories)];
}
//مجموع خرید هر مشتری
function getCustomerSpending(customerId) {
  let total = 0;

  for (let order of orders) {
    if (order.customerId === customerId && order.status === "completed") {
      total += order.total;
    }
  }

  return total;
}

