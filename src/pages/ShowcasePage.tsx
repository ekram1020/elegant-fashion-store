import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';
import { Filter } from 'lucide-react';
import {
    ProductList,
    ProductFilters,
    useFilteredProducts,
    MOCK_PRODUCTS
} from '@/features/products';
import { Button } from '@/components/ui/Button';
import { useCartStore, useUIStore } from '@/stores';


const ShowcasePage: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [isLoading] = useState(false);
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // Cart Store
    const addItem = useCartStore(state => state.addItem);

    // UI Store
    const { openCart } = useUIStore();

    const {
        filteredProducts,
        filters,
        setCategoryFilter,
        setPriceRangeFilter,
        setSizeFilter,
        setSearchQuery,
        clearFilters,
        availableCategories,
        availableSizes,
        meta
    } = useFilteredProducts(MOCK_PRODUCTS);

    const handleAddToCart = (product: any, size: string, color: string) => {
        addItem(product, size, color);
        const enName = product.name?.en || 'Item';
        toast.success(`${enName} (${size}) added to cart!`);
        openCart(); // Automatically open drawer
    };

    return (
        <div className="min-h-screen bg-primary-50">
            <div className="container mx-auto px-4 py-8">
                {/* Mobile Filter Toggle */}
                <div className="lg:hidden mb-6">
                    <Button
                        variant="outline"
                        fullWidth
                        leftIcon={<Filter className="w-4 h-4" />}
                        onClick={() => setIsSidebarOpen(true)}
                    >
                        {t('common.filters', 'Filters')}
                    </Button>
                </div>

                <div className="flex gap-8 items-start">
                    {/* Sidebar - Desktop */}
                    <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-24 bg-white p-6 rounded-2xl shadow-soft border border-primary-100/50">
                        <ProductFilters
                            filters={filters}
                            setCategoryFilter={setCategoryFilter}
                            setPriceRangeFilter={setPriceRangeFilter}
                            setSizeFilter={setSizeFilter}
                            setSearchQuery={setSearchQuery}
                            clearFilters={clearFilters}
                            availableCategories={availableCategories}
                            availableSizes={availableSizes}
                            priceBounds={{ min: meta.minPrice, max: meta.maxPrice }}
                        />
                    </aside>

                    {/* Sidebar - Mobile Drawer */}
                    {isSidebarOpen && (
                        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
                            {/* Backdrop */}
                            <div
                                className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
                                onClick={() => setIsSidebarOpen(false)}
                            />

                            {/* Drawer Panel */}
                            <div className={`fixed inset-y-0 ${i18n.dir() === 'rtl' ? 'right-0' : 'left-0'} w-full max-w-xs bg-white shadow-xl p-6 overflow-y-auto transition-transform`}>
                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-xl font-bold font-display text-primary-900">
                                        {t('common.filters', 'Filters')}
                                    </h2>
                                    <button
                                        onClick={() => setIsSidebarOpen(false)}
                                        className="p-2 text-neutral-400 hover:text-neutral-600 rounded-full hover:bg-neutral-100"
                                    >
                                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                        </svg>
                                    </button>
                                </div>

                                <ProductFilters
                                    filters={filters}
                                    setCategoryFilter={setCategoryFilter}
                                    setPriceRangeFilter={setPriceRangeFilter}
                                    setSizeFilter={setSizeFilter}
                                    setSearchQuery={setSearchQuery}
                                    clearFilters={clearFilters}
                                    availableCategories={availableCategories}
                                    availableSizes={availableSizes}
                                    priceBounds={{ min: meta.minPrice, max: meta.maxPrice }}
                                />
                            </div>
                        </div>
                    )}

                    {/* Main Content */}
                    <main className="flex-1 min-w-0">
                        {/* Optional: Add a hero banner or title here if needed, or rely on Navbar */}
                        <div className="flex items-center justify-between mb-6">
                            <h1 className="text-2xl font-bold font-display text-primary-900">
                                {t('common.showcase', 'Collection Showcase')}
                            </h1>
                            <span className="text-sm text-neutral-500">
                                {meta.filteredCount} {t('common.products', 'Products')}
                            </span>
                        </div>

                        <ProductList
                            products={filteredProducts}
                            isLoading={isLoading}
                            onAddToCart={handleAddToCart}
                        // Wishlist handled internally by ProductCard now
                        />
                    </main>
                </div>
            </div>
        </div>
    );
};

export default ShowcasePage;
