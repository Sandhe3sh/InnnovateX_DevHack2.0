import axios from "axios";

const API_BASE_URL = "http://localhost:8083/api";

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Users
export const getUsers = () => api.get("/users");
export const getUserById = (id) => api.get(`/users/${id}`);
export const addUser = (user) => api.post("/users", user);
export const updateUser = (id, user) => api.put(`/users/${id}`, user);
export const deleteUser = (id) => api.delete(`/users/${id}`);

// Dispensers
export const getAllDispensers = () => api.get("/dispenser/all");
export const getDispenserStatus = (id) => api.get(`/dispenser/status?dispenserId=${id}`);
export const dispenseItem = (dispenserId, stockId, quantity) =>
  api.post(`/dispenser/dispense?dispenserId=${dispenserId}&stockId=${stockId}&quantity=${quantity}`);

// Stock
export const getAllStock = () => api.get("/stock");
export const getStockById = (id) => api.get(`/stock/${id}`);
export const addStock = (stock) => api.post("/stock", stock);
export const updateStock = (id, stock) => api.put(`/stock/${id}`, stock);
export const deleteStock = (id) => api.delete(`/stock/${id}`);

// Transactions
export const getAllTransactions = () => api.get("/transactions/history");
export const getTransactionById = (id) => api.get(`/transactions/${id}`);
export const logTransaction = (transaction) => api.post("/transactions", transaction);
