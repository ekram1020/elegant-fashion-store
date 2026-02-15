import { useState, useMemo, useCallback } from 'react';
import type { Product } from '@/types';

export interface FilterState {
    categoryIds: string[];
    priceRange: [number, number];
    sizes: string[];
    searchQuery: string;
}

// const DEFAULT_PRICE_RANGE: [number, number] = [0, 1000];

export const useFilteredProducts = (initialProducts: Product[]) => {
    // Calculate min and max prices from products
    const maxPrice = useMemo(() => {
        if (initialProducts.length === 0) return 1000;
        return Math.max(...initialProducts.map(p => p.price));
    }, [initialProducts]);

    const minPrice = 0; // Usually 0

    const [filters, setFilters] = useState<FilterState>({
        categoryIds: [],
        priceRange: [minPrice, maxPrice],
        sizes: [],
        searchQuery: '',
    });

    // Helper to update filters
    const setCategoryFilter = useCallback((categoryId: string) => {
        setFilters(prev => {
            const isSelected = prev.categoryIds.includes(categoryId);
            return {
                ...prev,
                categoryIds: isSelected
                    ? prev.categoryIds.filter(id => id !== categoryId)
                    : [...prev.categoryIds, categoryId]
            };
        });
    }, []);

    const setPriceRangeFilter = useCallback((range: [number, number]) => {
        setFilters(prev => ({ ...prev, priceRange: range }));
    }, []);

    const setSizeFilter = useCallback((size: string) => {
        setFilters(prev => {
            const isSelected = prev.sizes.includes(size);
            return {
                ...prev,
                sizes: isSelected
                    ? prev.sizes.filter(s => s !== size)
                    : [...prev.sizes, size]
            };
        });
    }, []);

    const setSearchQuery = useCallback((query: string) => {
        setFilters(prev => ({ ...prev, searchQuery: query }));
    }, []);

    const clearFilters = useCallback(() => {
        setFilters({
            categoryIds: [],
            priceRange: [minPrice, maxPrice],
            sizes: [],
            searchQuery: '',
        });
    }, [minPrice, maxPrice]);

    // The filtering logic
    const filteredProducts = useMemo(() => {
        return initialProducts.filter(product => {
            // 1. Search Query
            if (filters.searchQuery) {
                const query = filters.searchQuery.toLowerCase();
                // Check English and Arabic names
                const matchesName =
                    product.name.en.toLowerCase().includes(query) ||
                    product.name.ar.toLowerCase().includes(query);

                if (!matchesName) return false;
            }

            // 2. Category Filter
            if (filters.categoryIds.length > 0) {
                if (!filters.categoryIds.includes(product.category.id)) {
                    return false;
                }
            }

            // 3. Price Range Filter
            const [min, max] = filters.priceRange;
            if (product.price < min || product.price > max) {
                return false;
            }

            // 4. Size Filter (if any size matches)
            if (filters.sizes.length > 0) {
                const productSizes = product.sizes.map(s => s.value);
                // Check if product has ANY of the selected sizes
                const hasSize = filters.sizes.some(size => productSizes.includes(size));
                if (!hasSize) return false;
            }

            return true;
        });
    }, [initialProducts, filters]);

    // Derived data for UI options (optional, could be passed in)
    const availableCategories = useMemo(() => {
        const categories = new Map();
        initialProducts.forEach(p => {
            if (!categories.has(p.category.id)) {
                categories.set(p.category.id, p.category);
            }
        });
        return Array.from(categories.values());
    }, [initialProducts]);

    const availableSizes = useMemo(() => {
        const sizes = new Set<string>();
        initialProducts.forEach(p => {
            p.sizes.forEach(s => sizes.add(s.value));
        });
        return Array.from(sizes).sort();
    }, [initialProducts]);

    return {
        filteredProducts,
        filters,
        setCategoryFilter,
        setPriceRangeFilter,
        setSizeFilter,
        setSearchQuery,
        clearFilters,
        availableCategories,
        availableSizes,
        meta: {
            minPrice,
            maxPrice,
            totalCount: initialProducts.length,
            filteredCount: filteredProducts.length
        }
    };
};
