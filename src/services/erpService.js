import {
  DEMO_USERS,
  INITIAL_CNF_AGENTS,
  INITIAL_DEALERS,
  INITIAL_DISCOUNTS,
  INITIAL_DISTRIBUTORS,
  INITIAL_INVENTORY,
  INITIAL_INVOICES,
  INITIAL_NOTIFICATIONS,
  INITIAL_PAYMENTS,
  INITIAL_PRICING,
  INITIAL_PURCHASE_ORDERS,
} from './mockData';

// In-memory store for demonstration mode; swap each method with api.get/post/put calls for Node/Express/MongoDB.
const state = {
  distributors: [...INITIAL_DISTRIBUTORS],
  cnfAgents: [...INITIAL_CNF_AGENTS],
  dealers: [...INITIAL_DEALERS],
  inventory: [...INITIAL_INVENTORY],
  pricing: [...INITIAL_PRICING],
  discounts: [...INITIAL_DISCOUNTS],
  purchaseOrders: [...INITIAL_PURCHASE_ORDERS],
  payments: [...INITIAL_PAYMENTS],
  invoices: [...INITIAL_INVOICES],
  notifications: [...INITIAL_NOTIFICATIONS],
};

export const erpService = {
  // Auth
  login: async (email, password) => {
    const found = DEMO_USERS.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );
    if (!found) {
      throw new Error('Invalid email or password. Try one of the demo credentials.');
    }
    return found;
  },

  // Distributors
  getDistributors: () => [...state.distributors],
  addDistributor: (item) => {
    const record = { ...item, id: item.id || `DIST-${Math.floor(100 + Math.random() * 900)}`, status: item.status || 'Pending' };
    state.distributors = [record, ...state.distributors];
    return record;
  },
  updateDistributorStatus: (id, status) => {
    state.distributors = state.distributors.map((d) => (d.id === id ? { ...d, status } : d));
    return state.distributors;
  },

  // C&F Agents
  getCnfAgents: () => [...state.cnfAgents],
  addCnfAgent: (item) => {
    const record = { ...item, id: item.id || `CNF-${Math.floor(100 + Math.random() * 900)}`, status: item.status || 'Pending' };
    state.cnfAgents = [record, ...state.cnfAgents];
    return record;
  },
  updateCnfStatus: (id, status) => {
    state.cnfAgents = state.cnfAgents.map((c) => (c.id === id ? { ...c, status } : c));
    return state.cnfAgents;
  },

  // Dealers
  getDealers: () => [...state.dealers],
  addDealer: (item) => {
    const record = { ...item, id: item.id || `DLR-${Math.floor(100 + Math.random() * 900)}`, status: item.status || 'Pending' };
    state.dealers = [record, ...state.dealers];
    return record;
  },
  updateDealerStatus: (id, status) => {
    state.dealers = state.dealers.map((d) => (d.id === id ? { ...d, status } : d));
    return state.dealers;
  },

  // Inventory
  getInventory: () => [...state.inventory],
  updateInventory: (id, updates) => {
    state.inventory = state.inventory.map((inv) =>
      inv.id === id ? { ...inv, ...updates, lastUpdated: new Date().toISOString().slice(0, 10) } : inv
    );
    return state.inventory;
  },

  // Pricing
  getPricing: () => [...state.pricing],
  addOrUpdatePricing: (item) => {
    const exists = state.pricing.some((p) => p.id === item.id);
    if (exists) {
      state.pricing = state.pricing.map((p) => (p.id === item.id ? { ...p, ...item } : p));
    } else {
      state.pricing = [{ ...item, id: `PRC-${Math.floor(100 + Math.random() * 900)}` }, ...state.pricing];
    }
    return state.pricing;
  },

  // Discounts
  getDiscounts: () => [...state.discounts],
  addDiscount: (item) => {
    const record = { ...item, id: `DSC-${Math.floor(100 + Math.random() * 900)}`, status: 'Active' };
    state.discounts = [record, ...state.discounts];
    return record;
  },

  // Purchase Orders
  getPurchaseOrders: () => [...state.purchaseOrders],
  createPurchaseOrder: (po) => {
    const record = {
      ...po,
      id: `PO-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      bookingId: `BK-${Math.floor(1000 + Math.random() * 9000)}`,
      status: 'Pending',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    state.purchaseOrders = [record, ...state.purchaseOrders];
    return record;
  },
  updatePOStatus: (id, status) => {
    state.purchaseOrders = state.purchaseOrders.map((po) => (po.id === id ? { ...po, status } : po));
    return state.purchaseOrders;
  },

  // Payments
  getPayments: () => [...state.payments],
  createPayment: (payment) => {
    const record = {
      ...payment,
      id: `TXN-${Math.floor(10000 + Math.random() * 90000)}`,
      paymentDate: new Date().toISOString().slice(0, 10),
      status: 'Pending',
    };
    state.payments = [record, ...state.payments];
    return record;
  },
  updatePaymentStatus: (id, status) => {
    state.payments = state.payments.map((p) => (p.id === id ? { ...p, status } : p));
    return state.payments;
  },

  // Invoices
  getInvoices: () => [...state.invoices],

  // Notifications
  getNotifications: () => [...state.notifications],
  markAllNotificationsRead: () => {
    state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
    return state.notifications;
  },
};
