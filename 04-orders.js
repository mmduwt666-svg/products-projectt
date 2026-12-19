const orders = [];

module.exports = orders;

function calculateOrderTotal(items) {
  let total = 0;

  for (let item of items) {
    let p = products.find((p) => p.id === item.productId);
    total += p.price * item.quantity;
  }

  return total;
}

//محاسبه تخفیف سفارش
function calculateDiscount(total, customer) {
  let discount = 0;

  if (customer.isVIP) {
    discount = 10;
  }

  if (total >= 10000) {
    discount += 5;
  }

  return Math.round((total * discount) / 100);
}

// ثبت سفارش AI
function createOrder(order) {
  let customer = customers.find((c) => c.id === order.customerId);

  let total = calculateOrderTotal(order.items);

  let newOrder = {
    id: orders.length + 1,
    customerId: order.customerId,
    items: order.items,
    total: total - calculateDiscount(total, customer),
    status: "pending",
  };

  orders.push(newOrder);
}

//پیدا کردن سفارش با شناسه
function getOrderById(id) {
  return orders.find((o) => o.id === id);
}

//دریافت سفارش مشتری
function getCustomerOrders(customerId) {
  return orders.filter((o) => o.customerId === customerId);
}
function cancelOrder(id) {
  let order = getOrderById(id);

  if (order && order.status === "pending") {
    order.status = "cancelled";
  }
}
// لغو سفارش
function cancelOrder(id) {
  let order = getOrderById(id);

  if (order && order.status === "pending") {
    order.status = "cancelled";
  }
}

// تکمیل سفارش
function completeOrder(id) {
  let order = getOrderById(id);

  if (order && order.status === "pending") {
    order.status = "completed";
  }
}
