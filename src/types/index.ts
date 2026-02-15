// Product Types
export interface Product {
    id: string;
    name: {
        en: string;
        ar: string;
    };
    description: {
        en: string;
        ar: string;
    };
    price: number;
    compareAtPrice?: number; // Original price for sales
    currency: string;
    images: ProductImage[];
    category: Category;
    subCategory?: SubCategory;
    sizes: ProductSize[];
    colors: ProductColor[];
    inStock: boolean;
    stockQuantity: number;
    sku: string;
    tags: string[];
    rating?: ProductRating;
    createdAt: string;
    updatedAt: string;
    isNew?: boolean;
    isFeatured?: boolean;
    isBestseller?: boolean;
}

export interface ProductImage {
    id: string;
    url: string;
    alt: {
        en: string;
        ar: string;
    };
    isPrimary: boolean;
    order: number;
}

export interface ProductSize {
    id: string;
    name: string;
    value: string; // e.g., "S", "M", "L", "XL"
    inStock: boolean;
}

export interface ProductColor {
    id: string;
    name: {
        en: string;
        ar: string;
    };
    hexCode: string;
    inStock: boolean;
}

export interface Category {
    id: string;
    name: {
        en: string;
        ar: string;
    };
    slug: string;
    image?: string;
}

export interface SubCategory {
    id: string;
    name: {
        en: string;
        ar: string;
    };
    slug: string;
    categoryId: string;
}

export interface ProductRating {
    average: number;
    count: number;
    reviews: Review[];
}

export interface Review {
    id: string;
    userId: string;
    userName: string;
    rating: number;
    comment: string;
    createdAt: string;
    verified: boolean;
}

// Order Types
export interface Order {
    id: string;
    orderNumber: string;
    userId: string;
    customer: CustomerInfo;
    items: OrderItem[];
    subtotal: number;
    tax: number;
    shippingFee: number;
    discount: number;
    total: number;
    currency: string;
    status: OrderStatus;
    paymentMethod: PaymentMethod;
    paymentStatus: PaymentStatus;
    shippingAddress: Address;
    billingAddress: Address;
    shippingMethod: ShippingMethod;
    trackingNumber?: string;
    notes?: string;
    createdAt: string;
    updatedAt: string;
    estimatedDelivery?: string;
    deliveredAt?: string;
}

export interface OrderItem {
    id: string;
    productId: string;
    product: Product;
    quantity: number;
    size?: ProductSize;
    color?: ProductColor;
    price: number; // Price at the time of purchase
    subtotal: number;
}

export interface CustomerInfo {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
}

export interface Address {
    id?: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    isDefault?: boolean;
}

export interface ShippingMethod {
    id: string;
    name: {
        en: string;
        ar: string;
    };
    description?: {
        en: string;
        ar: string;
    };
    price: number;
    estimatedDays: number;
}

export type OrderStatus =
    | 'pending'
    | 'confirmed'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled'
    | 'refunded';

export type PaymentMethod =
    | 'credit_card'
    | 'debit_card'
    | 'cash_on_delivery'
    | 'bank_transfer'
    | 'paypal';

export type PaymentStatus =
    | 'pending'
    | 'paid'
    | 'failed'
    | 'refunded';

// Cart Types
export interface CartItem {
    id: string;
    productId: string;
    product: Product;
    quantity: number;
    size?: ProductSize;
    color?: ProductColor;
}

// User Types
export interface User {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    phone?: string;
    avatar?: string;
    role: 'customer' | 'admin';
    addresses: Address[];
    createdAt: string;
    updatedAt: string;
}

// Auth Types
export interface LoginCredentials {
    email: string;
    password: string;
}

export interface RegisterData {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    phone?: string;
}

export interface AuthResponse {
    user: User;
    token: string;
    refreshToken: string;
}
