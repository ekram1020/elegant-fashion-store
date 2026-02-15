export const API_CONFIG = {
    // Base URL - will be replaced by your backend developer
    BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api',

    // API Endpoints
    ENDPOINTS: {
        // Auth
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        LOGOUT: '/auth/logout',
        REFRESH_TOKEN: '/auth/refresh',
        FORGOT_PASSWORD: '/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',

        // Products
        PRODUCTS: '/products',
        PRODUCT_BY_ID: (id: string) => `/products/${id}`,
        PRODUCT_CATEGORIES: '/products/categories',
        PRODUCT_SEARCH: '/products/search',

        // Cart
        CART: '/cart',
        CART_ITEMS: '/cart/items',
        CART_ITEM_BY_ID: (id: string) => `/cart/items/${id}`,

        // Orders
        ORDERS: '/orders',
        ORDER_BY_ID: (id: string) => `/orders/${id}`,
        ORDER_TRACKING: (orderNumber: string) => `/orders/track/${orderNumber}`,

        // User
        USER_PROFILE: '/user/profile',
        USER_ADDRESSES: '/user/addresses',
        USER_ORDERS: '/user/orders',
        USER_WISHLIST: '/user/wishlist',

        // Admin
        ADMIN_DASHBOARD: '/admin/dashboard',
        ADMIN_PRODUCTS: '/admin/products',
        ADMIN_ORDERS: '/admin/orders',
        ADMIN_USERS: '/admin/users',
    },

    // Request timeout (ms)
    TIMEOUT: 30000,

    // Headers
    HEADERS: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
} as const;
