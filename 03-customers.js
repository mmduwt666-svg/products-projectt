const customers = [
  {
    id: 101,
    name: "Ali",
    email: "ali@example.com",
    isVIP: false,
    address: { city: "Tehran" },
  },

  {
    id: 102,
    name: "Sara",
    email: "sara@example.com",
    isVIP: true,
    address: null,
  },

  { id: 103, name: "Reza", email: "reza@example.com", isVIP: false },
];

module.exports = customers;

// افزودن مشتری
function addCustomer(customer) {
  customers.push(customer);
  return customer;
}

// جست و جو با شناسه
function getCustomerById(id) {
  return customers.find((c) => c.id === id);
}

console.log(getCustomerById(102));

// جست و جو با نام
function searchCustomers(name) {
  return customers.filter((c) => c.name === name);
}

console.log(searchCustomers("Ali"));

//جست و جو VIP
function getVIPCustomers() {
  return customers.filter((c) => c.isVIP);
}

console.log(getVIPCustomers());

// جست و جو شهر
function getCustomerCity(customer) {
  if (customer.address && customer.address.city) {
    return customer.address.city;
  } else {
    return "Unknown";
  }
}
