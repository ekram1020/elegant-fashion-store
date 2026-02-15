import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Product } from '@/types';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProductCardSkeleton } from './ProductCardSkeleton';
import { useWishlistStore } from '@/stores/wishlistStore';

// Define a type for the props
interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product, size: string, color: string) => void;
  onToggleWishlist?: (product: Product) => void;
  isWishlisted?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> & { Skeleton: typeof ProductCardSkeleton } = ({
  product,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
}) => {
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language as 'en' | 'ar';

  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [error, setError] = useState<string | null>(null);

  // Wishlist Logic
  const { toggleItem, isInWishlist } = useWishlistStore();
  const isWishlistedState = isInWishlist(product.id);
  const isActive = isWishlisted ?? isWishlistedState;

  const handleToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    if (onToggleWishlist) {
      onToggleWishlist(product);
    } else {
      toggleItem(product);
    }
  };

  // Initialize with first color if available
  React.useEffect(() => {
    if (product.colors.length > 0 && !selectedColor) {
      setSelectedColor(product.colors[0].id);
    }
  }, [product.colors, selectedColor]);

  // Format price
  const formatPrice = (price: number, currency: string) => {
    return new Intl.NumberFormat(currentLang === 'ar' ? 'ar-EG' : 'en-US', {
      style: 'currency',
      currency: currency,
    }).format(price);
  };

  // Calculate discount percentage
  const discountPercentage = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  // Get primary image or first image
  const mainImage = product.images.find((img) => img.isPrimary) || product.images[0];

  const imageUrl = mainImage?.url || '/placeholder-image.jpg';
  const imageAlt = mainImage?.alt[currentLang] || product.name[currentLang];

  const handleAddToCart = () => {
    if (!product.inStock) return;

    if (product.sizes.length > 0 && !selectedSize) {
      setError(t('common.selectSize', 'Please select a size'));
      return;
    }

    const colorToAdd = selectedColor || (product.colors.length > 0 ? product.colors[0].id : 'default');
    const sizeToAdd = selectedSize || 'default';

    setError(null);
    onAddToCart?.(product, sizeToAdd, colorToAdd);
  };

  return (
    <div className="group relative flex flex-col h-full bg-white rounded-xl shadow-soft hover:shadow-soft-lg transition-all duration-300 overflow-hidden border border-neutral-100">
      {/* Image Container */}
      <div className="relative aspect-[3/4] overflow-hidden bg-neutral-100">
        <Link to={`/product/${product.id}`} className="block w-full h-full cursor-pointer">
          <img
            src={imageUrl}
            alt={imageAlt}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </Link>

        {/* Badges */}
        <div className="absolute top-3 start-3 flex flex-col gap-2 z-10">
          {product.isNew && (
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-secondary-700 w-fit">
              {t('common.new', 'New')}
            </Badge>
          )}
          {discountPercentage > 0 && (
            <Badge variant="destructive" className="bg-error/90 backdrop-blur-sm w-fit">
              -{discountPercentage}%
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="secondary" className="bg-neutral-800/90 text-white backdrop-blur-sm w-fit">
              {t('common.outOfStock', 'Out of Stock')}
            </Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <motion.button
          onClick={handleToggle}
          whileTap={{ scale: 0.8 }}
          className={`absolute top-3 end-3 p-2 rounded-full bg-white/80 backdrop-blur-sm shadow-sm transition-colors hover:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 ${isActive ? 'text-error' : 'text-neutral-400 hover:text-error'}`}
          aria-label={isActive ? "Remove from wishlist" : "Add to wishlist"}
        >
          <motion.svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isActive ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-5 h-5"
            initial={false}
            animate={{ scale: isActive ? [1.2, 1] : 1 }}
            transition={{ duration: 0.3 }}
          >
            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
          </motion.svg>
        </motion.button>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-grow p-4">
        <div className="text-xs text-neutral-500 mb-1 font-medium tracking-wide uppercase truncate">
          {product.category?.name[currentLang]}
        </div>

        <h3 className="text-base font-semibold text-neutral-900 mb-2 truncate group-hover:text-primary-700 transition-colors font-display">
          {product.name[currentLang]}
        </h3>

        <div className="flex items-end justify-between mb-3">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-primary-800">
                {formatPrice(product.price, product.currency)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-neutral-400 line-through decoration-neutral-400/60">
                  {formatPrice(product.compareAtPrice, product.currency)}
                </span>
              )}
            </div>

            {product.rating && (
              <div className="flex items-center gap-1 mt-1">
                <svg className="w-3 h-3 text-warning fill-current" viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" /></svg>
                <span className="text-xs text-neutral-500 font-medium">{product.rating.average} ({product.rating.count})</span>
              </div>
            )}
          </div>
        </div>

        <div className="mt-auto space-y-3">
          {product.sizes.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size.id}
                  onClick={() => {
                    setSelectedSize(size.value);
                    setError(null);
                  }}
                  disabled={!size.inStock}
                  className={`
                                h-7 px-2 min-w-[32px] rounded text-xs font-medium transition-all border
                                ${selectedSize === size.value
                      ? 'bg-neutral-900 text-white border-neutral-900'
                      : !size.inStock
                        ? 'bg-neutral-100 text-neutral-300 border-neutral-100 cursor-not-allowed decoration-neutral-400'
                        : 'bg-white text-neutral-600 border-neutral-200 hover:border-neutral-400'
                    }
                            `}
                >
                  {size.value}
                </button>
              ))}
            </div>
          )}

          {error && <p className="text-xs text-error font-medium animate-pulse">{error}</p>}

          <Button
            variant="primary"
            size="md"
            fullWidth
            onClick={handleAddToCart}
            disabled={!product.inStock}
            className="shadow-sm mt-2"
          >
            {product.inStock ? t('common.addToCart', 'Add to Cart') : t('common.outOfStock', 'Out of Stock')}
          </Button>
        </div>
      </div>
    </div>
  );
};

ProductCard.Skeleton = ProductCardSkeleton;

export default ProductCard;
