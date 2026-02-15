import React from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/Input';
import type { Category } from '@/types';

export interface ProductFiltersProps {
    filters: {
        categoryIds: string[];
        priceRange: [number, number];
        sizes: string[];
        searchQuery: string;
    };
    setCategoryFilter: (id: string) => void;
    setPriceRangeFilter: (range: [number, number]) => void;
    setSizeFilter: (size: string) => void;
    setSearchQuery: (query: string) => void;
    clearFilters: () => void;
    availableCategories: Category[];
    availableSizes: string[];
    priceBounds: { min: number; max: number };
}

export const ProductFilters: React.FC<ProductFiltersProps> = ({
    filters,
    setCategoryFilter,
    setPriceRangeFilter,
    setSizeFilter,
    setSearchQuery,
    clearFilters,
    availableCategories,
    availableSizes,
    priceBounds,
}) => {
    const { t, i18n } = useTranslation();
    const currentLang = i18n.language as 'en' | 'ar';

    // Handlers for price input
    const handleMinPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = Number(e.target.value);
        setPriceRangeFilter([val, filters.priceRange[1]]);
    };

    const handleMaxPriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = Number(e.target.value);
        setPriceRangeFilter([filters.priceRange[0], val]);
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-neutral-900 font-display">
                    {t('common.filters', 'Filters')}
                </h3>
                <button
                    onClick={clearFilters}
                    className="text-sm text-primary-600 hover:text-primary-700 font-medium hover:underline"
                >
                    {t('common.clearAll', 'Clear all')}
                </button>
            </div>

            {/* Search */}
            <div>
                <Input
                    placeholder={t('common.searchPlaceholder', 'Search products...')}
                    value={filters.searchQuery}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                    inputSize="default"
                    leftIcon={(
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    )}
                />
            </div>

            {/* Categories */}
            <div className="space-y-3">
                <h4 className="text-sm font-medium text-neutral-900 uppercase tracking-wider">
                    {t('common.categories', 'Categories')}
                </h4>
                <div className="space-y-2">
                    {availableCategories.map((category) => (
                        <label key={category.id} className="flex items-center gap-3 cursor-pointer group">
                            <div className="relative flex items-center">
                                <input
                                    type="checkbox"
                                    className="peer h-4 w-4 rounded border-neutral-300 text-primary-600 focus:ring-primary-500 transition-all cursor-pointer"
                                    checked={filters.categoryIds.includes(category.id)}
                                    onChange={() => setCategoryFilter(category.id)}
                                />
                            </div>
                            <span className={`text-sm transition-colors ${filters.categoryIds.includes(category.id)
                                ? 'text-primary-700 font-medium'
                                : 'text-neutral-600 group-hover:text-neutral-900'
                                }`}>
                                {category.name[currentLang]}
                            </span>
                        </label>
                    ))}
                </div>
            </div>

            {/* Price Range */}
            <div className="space-y-3">
                <h4 className="text-sm font-medium text-neutral-900 uppercase tracking-wider">
                    {t('common.price', 'Price')}
                </h4>
                <div className="flex items-center gap-3">
                    <Input
                        type="number"
                        min={0}
                        max={priceBounds.max}
                        value={filters.priceRange[0]}
                        onChange={handleMinPriceChange}
                        placeholder="Min"
                        inputSize="sm"
                        className="text-center"
                    />
                    <span className="text-neutral-400">-</span>
                    <Input
                        type="number"
                        min={0}
                        max={priceBounds.max}
                        value={filters.priceRange[1]}
                        onChange={handleMaxPriceChange}
                        placeholder="Max"
                        inputSize="sm"
                        className="text-center"
                    />
                </div>
            </div>

            {/* Sizes */}
            <div className="space-y-3">
                <h4 className="text-sm font-medium text-neutral-900 uppercase tracking-wider">
                    {t('common.size', 'Size')}
                </h4>
                <div className="flex flex-wrap gap-2">
                    {availableSizes.map((size) => {
                        const isSelected = filters.sizes.includes(size);
                        return (
                            <button
                                key={size}
                                onClick={() => setSizeFilter(size)}
                                className={`
                  h-9 min-w-[36px] px-3 rounded-md text-sm font-medium transition-all border
                  ${isSelected
                                        ? 'bg-primary-600 text-white border-primary-600 shadow-sm'
                                        : 'bg-white text-neutral-600 border-neutral-200 hover:border-primary-300 hover:text-primary-600'
                                    }
                `}
                            >
                                {size}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default ProductFilters;
