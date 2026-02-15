import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-hot-toast';
import {
    getProductById,
    getRelatedProducts,
    ProductCard
} from '@/features/products';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useCartStore, useUIStore } from '@/stores';

import { ArrowLeft, ArrowRight, Heart, Share2, Star } from 'lucide-react';

const ProductDetailsPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRTL = i18n.dir() === 'rtl';
    const currentLang = i18n.language as 'en' | 'ar';

    // Stores
    const addItem = useCartStore((state) => state.addItem);
    const { openCart } = useUIStore();

    // State
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [selectedColor, setSelectedColor] = useState<string>('');
    const [activeImageIndex, setActiveImageIndex] = useState(0);
    const [quantity, setQuantity] = useState(1);

    // Derived Data
    const product = id ? getProductById(id) : undefined;

    // Reset state when product changes
    useEffect(() => {
        if (product) {
            setSelectedSize('');
            setSelectedColor(product.colors[0]?.id || '');
            setActiveImageIndex(0);
            setQuantity(1);
        }
    }, [product]);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center p-4">
                <h2 className="text-2xl font-bold text-neutral-900 mb-2">Product Not Found</h2>
                <Button onClick={() => navigate('/')} variant="outline">
                    Return to Shop
                </Button>
            </div>
        );
    }

    const relatedProducts = getRelatedProducts(product.id, product.category.id);
    const activeImage = product.images[activeImageIndex] || product.images[0];

    // Price formatter
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
            style: 'currency',
            currency: product.currency,
        }).format(price);
    };

    const handleAddToCart = () => {
        if (!product.inStock) return;

        if (product.sizes.length > 0 && !selectedSize) {
            toast.error(t('common.selectSize', 'Please select a size'));
            return;
        }

        const sizeToAdd = selectedSize || 'default';
        const colorToAdd = selectedColor || (product.colors[0]?.id || 'default');

        // Add item n times based on quantity state
        for (let i = 0; i < quantity; i++) {
            addItem(product, sizeToAdd, colorToAdd);
        }

        toast.success(`${product.name[currentLang]} added to bag`);
        openCart();
    };

    return (
        <div className="min-h-screen bg-white pb-20 pt-8">
            <main className="container mx-auto px-4 py-8">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate(-1)}
                    className="mb-8"
                    leftIcon={isRTL ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                >
                    {t('common.back', 'Back to Collection')}
                </Button>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
                    {/* Left Column: Image Gallery */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <div className="aspect-[3/4] bg-neutral-50 rounded-2xl overflow-hidden shadow-sm relative group">
                            <img
                                src={activeImage.url}
                                alt={activeImage.alt[currentLang]}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            {/* Badges */}
                            <div className="absolute top-4 start-4 flex flex-col gap-2">
                                {product.isNew && <Badge variant="secondary">New</Badge>}
                                {!product.inStock && <Badge variant="secondary" className="bg-neutral-900 text-white">Out of Stock</Badge>}
                            </div>
                        </div>

                        {/* Thumbnails */}
                        {product.images.length > 1 && (
                            <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                {product.images.map((img, idx) => (
                                    <button
                                        key={img.id}
                                        onClick={() => setActiveImageIndex(idx)}
                                        className={`
                                            relative flex-shrink-0 w-20 h-24 rounded-lg overflow-hidden border-2 transition-all
                                            ${activeImageIndex === idx ? 'border-primary-600 ring-2 ring-primary-100' : 'border-transparent opacity-70 hover:opacity-100'}
                                        `}
                                    >
                                        <img
                                            src={img.url}
                                            alt={img.alt[currentLang]}
                                            className="w-full h-full object-cover"
                                        />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Right Column: Product Info */}
                    <div className="flex flex-col">
                        <div className="mb-2 text-sm font-medium text-primary-600 tracking-wider uppercase">
                            {product.category.name[currentLang]}
                        </div>

                        <h1 className="text-3xl md:text-4xl font-display font-bold text-neutral-900 mb-4">
                            {product.name[currentLang]}
                        </h1>

                        <div className="flex items-center gap-4 mb-6">
                            <div className="text-2xl font-bold text-primary-900">
                                {formatPrice(product.price)}
                            </div>
                            {product.compareAtPrice && (
                                <div className="text-lg text-neutral-400 line-through decoration-neutral-400/50">
                                    {formatPrice(product.compareAtPrice)}
                                </div>
                            )}
                            {product.rating && (
                                <div className="flex items-center gap-1 ms-auto bg-neutral-50 px-3 py-1 rounded-full">
                                    <Star className="w-4 h-4 text-warning fill-current" />
                                    <span className="text-sm font-medium text-neutral-700">{product.rating.average}</span>
                                    <span className="text-xs text-neutral-400">({product.rating.count})</span>
                                </div>
                            )}
                        </div>

                        <div className="prose prose-neutral max-w-none mb-8 text-neutral-600 leading-relaxed">
                            <p>{product.description[currentLang]}</p>
                        </div>

                        <div className="w-full h-px bg-neutral-100 mb-8" />

                        {/* Selectors */}
                        <div className="space-y-6 mb-8">
                            {/* Color Selector */}
                            {product.colors.length > 0 && (
                                <div>
                                    <label className="block text-sm font-medium text-neutral-900 mb-3">
                                        {t('common.color', 'Color')}: <span className="text-neutral-500 font-normal">{product.colors.find(c => c.id === selectedColor)?.name[currentLang]}</span>
                                    </label>
                                    <div className="flex flex-wrap gap-3">
                                        {product.colors.map(color => (
                                            <button
                                                key={color.id}
                                                onClick={() => setSelectedColor(color.id)}
                                                className={`
                                                    w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all
                                                    ${selectedColor === color.id ? 'border-primary-600 ring-2 ring-primary-100 scale-110' : 'border-transparent hover:scale-105 active:scale-95'}
                                                `}
                                                title={color.name[currentLang]}
                                                style={{ backgroundColor: color.hexCode }} // Mock data has hexCodes
                                            >
                                                {/* Checkmark for better a11y/visibility on white colors */}
                                                {selectedColor === color.id && (
                                                    <div className={`w-2.5 h-2.5 rounded-full ${color.hexCode.toLowerCase() === '#ffffff' ? 'bg-black' : 'bg-white'}`} />
                                                )}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Size Selector */}
                            {product.sizes.length > 0 && (
                                <div>
                                    <div className="flex justify-between items-center mb-3">
                                        <label className="text-sm font-medium text-neutral-900">
                                            {t('common.size', 'Size')}
                                        </label>
                                        <button className="text-xs text-primary-600 hover:text-primary-700 underline underline-offset-2">
                                            Size Guide
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                                        {product.sizes.map(size => (
                                            <button
                                                key={size.id}
                                                onClick={() => setSelectedSize(size.value)}
                                                disabled={!size.inStock}
                                                className={`
                                                    py-3 text-sm font-medium rounded-lg border transition-all
                                                    ${selectedSize === size.value
                                                        ? 'bg-neutral-900 text-white border-neutral-900 shadow-md'
                                                        : !size.inStock
                                                            ? 'bg-neutral-50 text-neutral-300 border-neutral-100 cursor-not-allowed decoration-slice line-through'
                                                            : 'bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400 hover:bg-neutral-50'
                                                    }
                                                `}
                                            >
                                                {size.name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Actions */}
                        <div className="flex flex-col sm:flex-row gap-4 mt-auto">
                            {/* Quantity (Optional) */}
                            <div className="hidden sm:flex items-center border border-neutral-200 rounded-lg h-12 w-32 shrink-0">
                                <button
                                    className="px-3 h-full text-neutral-500 hover:bg-neutral-50 rounded-s-lg"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                >-</button>
                                <span className="flex-1 text-center font-medium">{quantity}</span>
                                <button
                                    className="px-3 h-full text-neutral-500 hover:bg-neutral-50 rounded-e-lg"
                                    onClick={() => setQuantity(Math.min(product.stockQuantity, quantity + 1))}
                                >+</button>
                            </div>

                            <Button
                                variant="primary"
                                size="lg"
                                className="flex-1 h-12 text-base shadow-xl shadow-primary-900/10"
                                onClick={handleAddToCart}
                                disabled={!product.inStock}
                            >
                                {product.inStock ? t('common.addToCart', 'Add to Bag') : t('common.outOfStock', 'Out of Stock')}
                            </Button>

                            <button
                                className="h-12 w-12 flex items-center justify-center rounded-lg border border-neutral-200 text-neutral-500 hover:border-error hover:text-error transition-colors"
                                title="Add to Wishlist"
                            >
                                <Heart className="w-6 h-6" />
                            </button>
                        </div>

                        <div className="mt-6 flex items-center justify-center gap-2 text-sm text-neutral-500">
                            <Share2 className="w-4 h-4" />
                            <span className="underline decoration-dotted">Share this product</span>
                        </div>
                    </div>
                </div>

                {/* Related Products Section */}
                {relatedProducts.length > 0 && (
                    <div className="mt-24">
                        <h2 className="text-2xl font-display font-bold text-neutral-900 mb-8">
                            {t('product.related', 'You May Also Like')}
                        </h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {relatedProducts.map(p => (
                                <ProductCard
                                    key={p.id}
                                    product={p}
                                // Navigate to new product on click (ProductCard normally handles this via image click, but here we'll rely on it or duplicate logic. 
                                // Actually, standard ProductCard only has actions. We should wrap it or make image clickable via prop?
                                // For now, let's wrap the card in a Link or Click handler.
                                />
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
};

export default ProductDetailsPage;
