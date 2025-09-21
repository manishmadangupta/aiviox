// API Configuration for aiviox Multi-Domain Business Platform
// Replace these endpoints with your actual Spring Boot backend URLs

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080/api/v1"

// API Endpoints for Spring Boot Backend Integration
export const API_ENDPOINTS = {
  // Authentication
  LOGIN: `${API_BASE_URL}/auth/login`,
  REGISTER: `${API_BASE_URL}/auth/register`,
  REFRESH_TOKEN: `${API_BASE_URL}/auth/refresh`,

  // Demo Requests
  DEMO_REQUESTS: `${API_BASE_URL}/demo-requests`,

  // Solutions Management
  SOLUTIONS: `${API_BASE_URL}/solutions`,
  SOLUTION_BY_ID: (id: string) => `${API_BASE_URL}/solutions/${id}`,

  // Procurement Module
  PROCUREMENT: {
    FEATURES: `${API_BASE_URL}/procurement/features`,
    VENDORS: `${API_BASE_URL}/procurement/vendors`,
    VENDOR_BY_ID: (id: string) => `${API_BASE_URL}/procurement/vendors/${id}`,
    PURCHASE_ORDERS: `${API_BASE_URL}/procurement/purchase-orders`,
    PURCHASE_ORDER_BY_ID: (id: string) => `${API_BASE_URL}/procurement/purchase-orders/${id}`,
    INVOICES: `${API_BASE_URL}/procurement/invoices`,
    INVOICE_BY_ID: (id: string) => `${API_BASE_URL}/procurement/invoices/${id}`,
    INVOICE_MATCHING: `${API_BASE_URL}/procurement/invoices/match`,
    AI_INSIGHTS: `${API_BASE_URL}/procurement/ai/insights`,
    AI_RECOMMENDATIONS: `${API_BASE_URL}/procurement/ai/recommendations`,
  },

  // CRM Module (Coming Soon)
  CRM: {
    CONTACTS: `${API_BASE_URL}/crm/contacts`,
    LEADS: `${API_BASE_URL}/crm/leads`,
    OPPORTUNITIES: `${API_BASE_URL}/crm/opportunities`,
    CAMPAIGNS: `${API_BASE_URL}/crm/campaigns`,
  },

  // Logistics Module (Coming Soon)
  LOGISTICS: {
    INVENTORY: `${API_BASE_URL}/logistics/inventory`,
    SHIPMENTS: `${API_BASE_URL}/logistics/shipments`,
    WAREHOUSES: `${API_BASE_URL}/logistics/warehouses`,
    ROUTES: `${API_BASE_URL}/logistics/routes`,
  },

  // Analytics (Cross-domain)
  ANALYTICS: {
    DASHBOARD: `${API_BASE_URL}/analytics/dashboard`,
    REPORTS: `${API_BASE_URL}/analytics/reports`,
    INSIGHTS: `${API_BASE_URL}/analytics/insights`,
  },

  // User Management
  USERS: `${API_BASE_URL}/users`,
  USER_PROFILE: `${API_BASE_URL}/users/profile`,
}

// API Helper Functions
export const apiRequest = async (endpoint: string, options: RequestInit = {}) => {
  const token = localStorage.getItem("authToken") // Adjust based on your auth implementation

  const defaultHeaders = {
    "Content-Type": "application/json",
    ...(token && { Authorization: `Bearer ${token}` }),
  }

  const config: RequestInit = {
    ...options,
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
  }

  try {
    const response = await fetch(endpoint, config)

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`)
    }

    return await response.json()
  } catch (error) {
    console.error("[v0] API Request Error:", error)
    throw error
  }
}

// Specific API Functions for common operations
export const demoRequestAPI = {
  create: (data: any) =>
    apiRequest(API_ENDPOINTS.DEMO_REQUESTS, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  getAll: () => apiRequest(API_ENDPOINTS.DEMO_REQUESTS),

  getById: (id: string) => apiRequest(`${API_ENDPOINTS.DEMO_REQUESTS}/${id}`),
}

export const vendorAPI = {
  getAll: () => apiRequest(API_ENDPOINTS.PROCUREMENT.VENDORS),

  getById: (id: string) => apiRequest(API_ENDPOINTS.PROCUREMENT.VENDOR_BY_ID(id)),

  create: (data: any) =>
    apiRequest(API_ENDPOINTS.PROCUREMENT.VENDORS, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    apiRequest(API_ENDPOINTS.PROCUREMENT.VENDOR_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  delete: (id: string) =>
    apiRequest(API_ENDPOINTS.PROCUREMENT.VENDOR_BY_ID(id), {
      method: "DELETE",
    }),
}

export const purchaseOrderAPI = {
  getAll: () => apiRequest(API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDERS),

  getById: (id: string) => apiRequest(API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDER_BY_ID(id)),

  create: (data: any) =>
    apiRequest(API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDERS, {
      method: "POST",
      body: JSON.stringify(data),
    }),

  update: (id: string, data: any) =>
    apiRequest(API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDER_BY_ID(id), {
      method: "PUT",
      body: JSON.stringify(data),
    }),

  approve: (id: string) =>
    apiRequest(`${API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDER_BY_ID(id)}/approve`, {
      method: "POST",
    }),
}

export const solutionsAPI = {
  getAll: () => apiRequest(API_ENDPOINTS.SOLUTIONS),
  getById: (id: string) => apiRequest(API_ENDPOINTS.SOLUTION_BY_ID(id)),
  getAvailable: () => apiRequest(`${API_ENDPOINTS.SOLUTIONS}?status=available`),
}

export const procurementAPI = {
  features: {
    getAll: () => apiRequest(API_ENDPOINTS.PROCUREMENT.FEATURES),
  },
  vendors: {
    getAll: () => apiRequest(API_ENDPOINTS.PROCUREMENT.VENDORS),
    getById: (id: string) => apiRequest(API_ENDPOINTS.PROCUREMENT.VENDOR_BY_ID(id)),
    create: (data: any) =>
      apiRequest(API_ENDPOINTS.PROCUREMENT.VENDORS, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id: string, data: any) =>
      apiRequest(API_ENDPOINTS.PROCUREMENT.VENDOR_BY_ID(id), {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id: string) =>
      apiRequest(API_ENDPOINTS.PROCUREMENT.VENDOR_BY_ID(id), {
        method: "DELETE",
      }),
  },
  purchaseOrders: {
    getAll: () => apiRequest(API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDERS),
    getById: (id: string) => apiRequest(API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDER_BY_ID(id)),
    create: (data: any) =>
      apiRequest(API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDERS, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    approve: (id: string) =>
      apiRequest(`${API_ENDPOINTS.PROCUREMENT.PURCHASE_ORDER_BY_ID(id)}/approve`, {
        method: "POST",
      }),
  },
  ai: {
    getInsights: () => apiRequest(API_ENDPOINTS.PROCUREMENT.AI_INSIGHTS),
    getRecommendations: () => apiRequest(API_ENDPOINTS.PROCUREMENT.AI_RECOMMENDATIONS),
  },
}
