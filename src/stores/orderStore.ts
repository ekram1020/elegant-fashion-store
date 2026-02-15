import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from './cartStore';

export interface CustomerInfo {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    address: string;
}

export interface Order {
    id: string;
    customer: CustomerInfo;
    items: CartItem[];
    subtotal: number;
    discount: number;
    shipping: number;
    total: number;
    date: string;
    status: 'pending' | 'processing' | 'shipped' | 'delivered';
}

interface OrderState {
    orders: Order[];
    placeOrder: (order: Order) => void;
    getOrderById: (id: string) => Order | undefined;
    getLastOrder: () => Order | undefined;
}

export const useOrderStore = create<OrderState>()(
    persist(
        (set, get) => ({
            orders: [],
            placeOrder: (order) => set((state) => ({ orders: [order, ...state.orders] })),
            getOrderById: (id) => get().orders.find((o) => o.id === id),
            getLastOrder: () => get().orders[0], // Assuming unshift/prepend logic
        }),
        {
            name: 'order-storage',
        }
    )
);
