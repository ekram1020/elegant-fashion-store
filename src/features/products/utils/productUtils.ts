import type { Product } from '@/types';
import { MOCK_PRODUCTS } from './mockData';

export const getProductById = (id: string): Product | undefined => {
    return MOCK_PRODUCTS.find((p) => p.id === id);
};

export const getRelatedProducts = (currentProductId: string, categoryId: string, limit: number = 4): Product[] => {
    return MOCK_PRODUCTS
        .filter((p) => p.category.id === categoryId && p.id !== currentProductId)
        .slice(0, limit);
};
