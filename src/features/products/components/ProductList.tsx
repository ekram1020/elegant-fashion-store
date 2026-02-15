import React from 'react';
import type { Product } from '@/types';
import ProductCard from './ProductCard';
import { ProductCardSkeleton } from './ProductCardSkeleton';

interface ProductListProps {
    products: Product[];
    isLoading?: boolean;
    onAddToCart?: (product: Product, size: string, color: string) => void;
    onToggleWishlist?: (product: Product) => void;
    wishlistItems?: string[]; // Array of product IDs
}

export const ProductList: React.FC<ProductListProps> = ({
    products,
    isLoading = false,
    onAddToCart,
    onToggleWishlist,
    wishlistItems = [],
}) => {
    // Loading State
    if (isLoading) {
        return (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
                {Array.from({ length: 8 }).map((_, index) => (
                    <ProductCardSkeleton key={index} />
                ))}
            </div>
        );
    }

    // Empty State
    if (!isLoading && products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="bg-neutral-100 p-4 rounded-full mb-4">
                    <svg className="w-8 h-8 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                    </svg>
                </div>
                <h3 className="text-lg font-medium text-neutral-900 mb-1">No products found</h3>
                <p className="text-neutral-500">Try adjusting your filters or search criteria.</p>
            </div>
        );
    }

    // Loaded State
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
            {products.map((product) => (
                <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={onAddToCart}
                    onToggleWishlist={onToggleWishlist}
                    isWishlisted={wishlistItems.includes(product.id)}
                />
            ))}
        </div>
    );
};

export default ProductList;
