// دریافت محصولات
//A
async function getProducts() {
  try {
    const response = await fetch("https://dummyjson.com/products");

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();

    console.log(data.products);
  } catch (error) {
    console.log(error.message);
  }
}

getProducts();

//-------------------------------------------
async function getUsers() {
  try {
    const response = await fetch("https://dummyjson.com/users");

    if (!response.ok) {
      throw new Error("Request failed");
    }

    const data = await response.json();

    console.log(data.users);
  } catch (error) {
    console.log(error.message);
  }
}

getUsers();

// فیلتر محصولات موجود
function filterProducts(products) {
  return products.filter(
    (p) => p.stock > 0 && Number.isFinite(p.price) && p.price > 0,
  );
}

// تبدیل ساختار محصولات
function convertProducts(products) {
  return products.map((p) => ({
    id: p.id,
    name: p.title,
    category: p.category,
    price: Math.round(p.price),
    stock: p.stock,
    isActive: true,
  }));
}
// تبدیل ساختار مشتریان
function convertProducts(products) {
  return products.map((p) => ({
    id: p.id,
    name: p.title,
    category: p.category,
    price: Math.round(p.price),
    stock: p.stock,
    isActive: true,
  }));
}
// نمایش تعداد اطلاعات
async function showCount() {
  try {
    const products = await getProducts();
    const users = await getUsers();

    console.log("Products:", products.length);
    console.log("Users:", users.length);
  } catch (error) {
    console.log(error.message);
  }
}
// اجرای ترتیبی
async function loadSequential() {
  const products = await getProducts();
  const users = await getUsers();

  return { products, users };
}
// اجرای همزمان
async function loadConcurrent() {
  const [products, users] = await Promise.all([getProducts(), getUsers()]);

  return { products, users };
}
// دریافت نتیجه در صورت شکست
async function loadPartial() {
  const result = await Promise.allSettled([getProducts(), getUsers()]);

  return result;
}
//شبیه‌سازی تأخیر
function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}
// مقایسه زمان اجرا
async function testTime() {
  console.time("Sequential");

  await delay(1000);
  await delay(1500);

  console.timeEnd("Sequential");

  console.time("Concurrent");

  await Promise.all([delay(1000), delay(1500)]);

  console.timeEnd("Concurrent");
}

testTime();

// مدیریت خطا

if (response.status === 404) {
  throw new Error("Not found");
}

if (response.status === 500) {
  throw new Error("Server error");
}

if (!response.ok) {
  throw new Error("Request failed");
}

//مدیریت Timeout

async function fetchWithTimeout(url, timeout = 3000) {
  const controller = new AbortController();

  const timer = setTimeout(() => {
    controller.abort();
  }, timeout);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    if (controller.signal.aborted) {
      throw new Error("Timeout");
    }

    throw error;
  } finally {
    clearTimeout(timer);
  }
}
//استفاده از then، catch و finally
getProducts()
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.log(error.message);
  })
  .finally(() => {
    console.log("Finished");
  });

//استفاده از try، catch و finally
async function testAPI() {
  try {
    const data = await fetchWithTimeout("https://dummyjson.com/products");

    console.log(data);
  } catch (error) {
    console.log(error.message);
  } finally {
    console.log("Finished");
  }
}

//ساخت Callback برای ارسال رسید

function sendReceipt(orderId, success, callback) {
  setTimeout(() => {
    if (success) {
      callback(null, `Receipt sent for order ${orderId}`);
    } else {
      callback(new Error("Receipt failed"));
    }
  }, 1000);
}

//تبدیل Callback به Promise

function sendReceiptPromise(orderId, success) {
  return new Promise((resolve, reject) => {
    sendReceipt(orderId, success, (error, result) => {
      if (error) {
        reject(error);
      } else {
        resolve(result);
      }
    });
  });
}
// تست ارسال سر رسید
async function testReceipt() {
  try {
    const result = await sendReceiptPromise(1, true);

    console.log(result);
  } catch (error) {
    console.log(error.message);
  }
}

testReceipt();

// تبدیل سفارش به JSON
function orderToJSON(order) {
  return JSON.stringify(order);
}

// تبدیل JSON به ابجکت

function jsonToOrder(json) {
  try {
    const order = JSON.parse(json);

    if (!order || !Array.isArray(order.items)) {
      throw new Error("Invalid order");
    }

    return order;
  } catch (error) {
    console.log(error.message);
    return null;
  }
}
