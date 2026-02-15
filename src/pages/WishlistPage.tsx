import React from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag } from 'lucide-react';
import { useWishlistStore, useCartStore } from '@/stores';
import { ProductList } from '@/features/products';
import { Button } from '@/components/ui/Button';

const WishlistPage: React.FC = () => {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const { items: wishlistItems } = useWishlistStore();
    const addItem = useCartStore((state) => state.addItem);

    return (
        <div className="container mx-auto px-4 py-8 min-h-[60vh]">
            <div className="flex items-center gap-3 mb-8">
                <Heart className="w-8 h-8 text-primary-500 fill-current" />
                <h1 className="text-3xl font-display font-bold text-primary-900">
                    {t('wishlist.title', 'My Wishlist')}
                </h1>
                <span className="text-neutral-500 text-lg">({wishlistItems.length})</span>
            </div>

            {wishlistItems.length > 0 ? (
                <ProductList
                    products={wishlistItems}
                    onAddToCart={(p, s, c) => addItem(p, s, c)}
                // ProductCard handles toggle logic internally via store now
                />
            ) : (
                <div className="flex flex-col items-center justify-center py-20 text-center bg-neutral-50 rounded-2xl border border-dashed border-neutral-200">
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-sm mb-6">
                        <Heart className="w-10 h-10 text-neutral-300" />
                    </div>
                    <h2 className="text-xl font-bold text-neutral-900 mb-2">
                        {t('wishlist.emptyTitle', 'Your wishlist is empty')}
                    </h2>
                    <p className="text-neutral-500 max-w-sm mb-8">
                        {t('wishlist.emptyDesc', 'Save items you love here to buy them later.')}
                    </p>
                    <Button
                        variant="primary"
                        size="lg"
                        onClick={() => navigate('/')}
                        leftIcon={<ShoppingBag className="w-5 h-5" />}
                    >
                        {t('common.startShopping', 'Start Shopping')}
                    </Button>
                </div>
            )}
        </div>
    );
};

export default WishlistPage;
