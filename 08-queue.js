//ساخت کلاس صف
export class Queue {
  constructor() {
    this.items = [];
  }
  enqueue(item) {
    this.items.push(item);
  }
  dequeue() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items.shift();
  }
  peek() {
    if (this.isEmpty()) {
      return undefined;
    }
    return this.items[0];
  }
  isEmpty() {
    return this.items.length === 0;
  }
  size() {
    return this.items.length;
  }
}

//تاریخچه عملیات

export class Stack {
  constructor() {
    this.items = [];
  }

  push(item) {
    this.items.push(item);
  }

  pop() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.items.pop();
  }

  peek() {
    if (this.isEmpty()) {
      return undefined;
    }

    return this.items[this.items.length - 1];
  }

  isEmpty() {
    return this.items.length === 0;
  }
}

//جست و جوی خطی محصولات
export function linearSearch(products, id) {
  for (let i = 0; i < products.length; i++) {
    if (products[i].id === id) {
      return products[i];
    }
  }

  return null;
}

//مرتب‌سازی محصولات بر اساس قیمت
export function sortProductsByPrice(products) {
  const sortedProducts = [...products];

  for (let i = 0; i < sortedProducts.length - 1; i++) {
    for (let j = 0; j < sortedProducts.length - 1 - i; j++) {
      if (sortedProducts[j].price > sortedProducts[j + 1].price) {
        const temp = sortedProducts[j];

        sortedProducts[j] = sortedProducts[j + 1];
        sortedProducts[j + 1] = temp;
      }
    }
  }

  return sortedProducts;
}

//ساخت Hash Map
export function createProductMap(products) {
  const productMap = new Map();

  products.forEach((product) => {
    productMap.set(product.id, product);
  });

  return productMap;
}

export function getProductById(productMap, id) {
  return productMap.get(id) || null;
}
