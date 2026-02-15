import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types';

export interface CartItem {
    id: string; // Unique ID composed of productId + size + color
    productId: string;
    name: {
        en: string;
        ar: string;
    };
    price: number;
    image: string;
    selectedSize: string;
    selectedColor: string;
    quantity: number;
    maxQuantity: number;
}

interface CartState {
    items: CartItem[];
    addItem: (product: Product, size: string, color: string) => void;
    removeItem: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    totalPrice: () => number;
    totalItemsCount: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product, size, color) => {
                const uniqueId = `${product.id}-${size}-${color}`;
                const existingItem = get().items.find((item) => item.id === uniqueId);

                if (existingItem) {
                    // Update quantity if item already exists with same variants
                    set((state) => ({
                        items: state.items.map((item) =>
                            item.id === uniqueId
                                ? { ...item, quantity: Math.min(item.quantity + 1, item.maxQuantity) } // Respect max stock
                                : item
                        ),
                    }));
                } else {
                    // Add new item
                    const newItem: CartItem = {
                        id: uniqueId,
                        productId: product.id,
                        name: product.name,
                        price: product.price,
                        // Use primary image or fallback
                        image: product.images.find(img => img.isPrimary)?.url || product.images[0]?.url || '',
                        selectedSize: size,
                        selectedColor: color,
                        quantity: 1,
                        maxQuantity: product.stockQuantity,
                    };

                    set((state) => ({
                        items: [...state.items, newItem],
                    }));
                }
            },

            removeItem: (itemId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== itemId),
                }));
            },

            updateQuantity: (itemId, quantity) => {
                set((state) => ({
                    items: state.items.map((item) => {
                        if (item.id === itemId) {
                            // Ensure quantity is positive and doesn't exceed max stock
                            const newQuantity = Math.max(1, Math.min(quantity, item.maxQuantity));
                            return { ...item, quantity: newQuantity };
                        }
                        return item;
                    }),
                }));
            },

            clearCart: () => set({ items: [] }),

            totalPrice: () => {
                return get().items.reduce((total, item) => total + item.price * item.quantity, 0);
            },

            totalItemsCount: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },
        }),
        {
            name: 'cart-storage', // name of the item in the storage (must be unique)
            // partialize: (state) => ({ items: state.items }), // Only persist items (optional optimization)
        }
    )
);
