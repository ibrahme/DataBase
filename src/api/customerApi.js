// src/api/customerApi.js - Version  mockees
const mockCustomers = [
  {
    customer_code: "CUST001",
    customer_name: "ООО \"Ромашка\"",
    customer_inn: "1234567890",
    customer_kpp: "",
    customer_legal_address: "",
    customer_postal_address: "",
    customer_email: "",
    customer_code_main: null,
    is_organization: true,
    is_person: false
  },
  {
    customer_code: "CUST002",
    customer_name: "ИП Иванов И.И.",
    customer_inn: "0987654321",
    customer_kpp: "",
    customer_legal_address: "",
    customer_postal_address: "",
    customer_email: "",
    customer_code_main: null,
    is_organization: false,
    is_person: true
  }
];

const mockLots = [
  {
    lot_id: 1,
    lot_name: "Ноутбук Lenovo",
    customer_code: "CUST001",
    customer_name: "ООО \"Ромашка\"",
    price: 50000.00,
    currency_code: "RUB",
    nds_rate: "20%",
    place_delivery: "Москва",
    date_delivery: "2024-12-31T18:00:00.000Z"
  },
  {
    lot_id: 2,
    lot_name: "Кресло офисное",
    customer_code: "CUST002",
    customer_name: "ИП Иванов И.И.",
    price: 15000.00,
    currency_code: "RUB",
    nds_rate: "20%",
    place_delivery: "Санкт-Петербург",
    date_delivery: "2024-12-25T12:00:00.000Z"
  }
];

export const customerApi = {
  getAll: () => Promise.resolve({ data: mockCustomers }),
  getByCode: (code) => Promise.resolve({
    data: mockCustomers.find(c => c.customer_code === code) || {}
  }),
  create: (customerData) => {
    const newCustomer = { ...customerData };
    mockCustomers.push(newCustomer);
    return Promise.resolve({ data: newCustomer });
  },
  update: (code, customerData) => Promise.resolve({ data: customerData }),
  delete: (code) => Promise.resolve({}),
};

export const lotApi = {
  getAll: () => Promise.resolve({ data: mockLots }),
  create: (lotData) => {
    const newLot = {
      ...lotData,
      lot_id: mockLots.length + 1,
      customer_name: mockCustomers.find(c => c.customer_code === lotData.customer_code)?.customer_name || ''
    };
    mockLots.push(newLot);
    return Promise.resolve({ data: newLot });
  },
  getStats: () => Promise.resolve({
    data: {
      totalCustomers: mockCustomers.length,
      totalLots: mockLots.length,
      totalValue: mockLots.reduce((sum, lot) => sum + lot.price, 0)
    }
  }),
};