import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '@/types';

interface WishlistState {
    items: Product[];
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    toggleItem: (product: Product) => void;
    isInWishlist: (productId: string) => boolean;
    clearWishlist: () => void;
    count: () => number;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],
            addItem: (product) => {
                const items = get().items;
                if (!items.find((i) => i.id === product.id)) {
                    set({ items: [...items, product] });
                }
            },
            removeItem: (productId) => {
                set({ items: get().items.filter((i) => i.id !== productId) });
            },
            toggleItem: (product) => {
                const { items, addItem, removeItem } = get();
                if (items.find((i) => i.id === product.id)) {
                    removeItem(product.id);
                } else {
                    addItem(product);
                }
            },
            isInWishlist: (productId) => {
                return !!get().items.find((i) => i.id === productId);
            },
            clearWishlist: () => set({ items: [] }),
            count: () => get().items.length,
        }),
        {
            name: 'wishlist-storage',
        }
    )
);
