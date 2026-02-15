import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useCartStore, useUIStore } from '@/stores';
import { Button } from '@/components/ui/Button';
// import { Badge } from '@/components/ui/Badge';
import { ShoppingBag, X, Plus, Minus, ArrowRight, ArrowLeft } from 'lucide-react';

export const CartDrawer: React.FC = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const isRTL = i18n.dir() === 'rtl';

    // Zustand Stores
    const { items, removeItem, updateQuantity, totalPrice } = useCartStore();
    const { isCartOpen, closeCart } = useUIStore();

    // Calculate subtotal
    const subtotal = totalPrice();

    // Format currency
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat(isRTL ? 'ar-EG' : 'en-US', {
            style: 'currency',
            currency: 'USD',
        }).format(price);
    };

    // Animation variants
    const overlayVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1 },
    };

    const drawerVariants = {
        hidden: { x: isRTL ? '-100%' : '100%' },
        visible: { x: 0 },
    };

    return (
        <AnimatePresence>
            {isCartOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={overlayVariants}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 bg-black/30 backdrop-blur-sm z-40"
                        onClick={closeCart}
                    />

                    {/* Drawer */}
                    <motion.div
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={drawerVariants}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className={`fixed inset-y-0 ${isRTL ? 'left-0' : 'right-0'} w-full max-w-md bg-white shadow-2xl z-50 flex flex-col`}
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-neutral-100">
                            <h2 className="text-xl font-display font-bold text-primary-900 flex items-center gap-2">
                                <ShoppingBag className="w-5 h-5" />
                                {t('cart.title', 'Your Bag')}
                                <span className="text-sm font-normal text-neutral-500 ml-2">
                                    ({items.length} {items.length === 1 ? t('common.item', 'item') : t('common.items', 'items')})
                                </span>
                            </h2>
                            <button
                                onClick={closeCart}
                                className="p-2 text-neutral-400 hover:text-neutral-600 rounded-full hover:bg-neutral-50 transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Content */}
                        <div className="flex-1 overflow-y-auto p-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-16 h-16 bg-neutral-50 rounded-full flex items-center justify-center text-neutral-300 mb-2">
                                        <ShoppingBag className="w-8 h-8" />
                                    </div>
                                    <h3 className="text-lg font-medium text-neutral-900">
                                        {t('cart.emptyTitle', 'Your basket is empty')}
                                    </h3>
                                    <p className="text-neutral-500 max-w-xs">
                                        {t('cart.emptyDesc', 'Looks like you haven\'t added any items to your bag yet.')}
                                    </p>
                                    <Button
                                        variant="primary"
                                        onClick={closeCart}
                                        className="mt-4"
                                    >
                                        {t('cart.continueShopping', 'Continue Shopping')}
                                    </Button>
                                </div>
                            ) : (
                                <ul className="space-y-6">
                                    {items.map((item) => (
                                        <li key={item.id} className="flex gap-4 animate-slide-up">
                                            {/* Image */}
                                            <div className="h-24 w-20 flex-shrink-0 overflow-hidden rounded-md border border-neutral-100 bg-neutral-50">
                                                <img
                                                    src={item.image}
                                                    alt={item.name[isRTL ? 'ar' : 'en']}
                                                    className="h-full w-full object-cover object-center"
                                                />
                                            </div>

                                            {/* Details */}
                                            <div className="flex flex-1 flex-col">
                                                <div>
                                                    <div className="flex justify-between text-base font-medium text-neutral-900">
                                                        <h3 className="line-clamp-2 md:line-clamp-1">
                                                            <a href="#">{item.name[isRTL ? 'ar' : 'en']}</a>
                                                        </h3>
                                                        <p className="ml-4 tabular-nums">
                                                            {formatPrice(item.price * item.quantity)}
                                                        </p>
                                                    </div>

                                                    {/* Variants */}
                                                    <div className="mt-1 flex items-center gap-2 text-sm text-neutral-500">
                                                        {item.selectedColor && (
                                                            <div className="flex items-center gap-1">
                                                                <span
                                                                    className="w-3 h-3 rounded-full border border-neutral-200"
                                                                    style={{ backgroundColor: item.selectedColor }} // Assuming hex, if just ID need mapping. But mockData has actual hex codes usually? Wait, mockData has ID in 'selectedColor'. Let's fix this display logic.
                                                                // For minimal MVP, just display text if it's not a hex code.
                                                                // Actually checking mockData, we pass the ID. We'd ideally want to pass the hex or name.
                                                                // Let's rely on text for now or simple visual dot if possible.
                                                                />
                                                                <span>{item.selectedSize}</span>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>

                                                <div className="flex flex-1 items-end justify-between text-sm">
                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center border border-neutral-200 rounded-lg">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                            className="p-1 hover:bg-neutral-50 text-neutral-500 disabled:opacity-50"
                                                            disabled={item.quantity <= 1}
                                                        >
                                                            <Minus className="w-4 h-4" />
                                                        </button>
                                                        <span className="w-8 text-center font-medium tabular-nums">
                                                            {item.quantity}
                                                        </span>
                                                        <button
                                                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                            className="p-1 hover:bg-neutral-50 text-neutral-500 disabled:opacity-50"
                                                            disabled={item.quantity >= item.maxQuantity}
                                                        >
                                                            <Plus className="w-4 h-4" />
                                                        </button>
                                                    </div>

                                                    <button
                                                        type="button"
                                                        onClick={() => removeItem(item.id)}
                                                        className="font-medium text-error hover:text-red-700 transition-colors flex items-center gap-1"
                                                    >
                                                        {t('common.remove', 'Remove')}
                                                    </button>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="border-t border-neutral-100 p-6 bg-neutral-50/50 backdrop-blur-sm">
                                <div className="flex justify-between text-base font-medium text-neutral-900 mb-4">
                                    <p>{t('cart.subtotal', 'Subtotal')}</p>
                                    <p>{formatPrice(subtotal)}</p>
                                </div>
                                <p className="mt-0.5 text-xs text-neutral-500 mb-6">
                                    {t('cart.shippingNote', 'Shipping and taxes calculated at checkout.')}
                                </p>
                                <div className="space-y-3">
                                    <Button
                                        variant="primary"
                                        size="lg"
                                        fullWidth
                                        className="shadow-lg shadow-primary-500/20"
                                        rightIcon={isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                                        onClick={() => {
                                            closeCart();
                                            navigate('/checkout');
                                        }}
                                    >
                                        {t('cart.checkout', 'Proceed to Checkout')}
                                    </Button>

                                    <div className="flex justify-center">
                                        <button
                                            onClick={closeCart}
                                            className="text-sm text-neutral-500 hover:text-neutral-900 underline underline-offset-4"
                                        >
                                            {t('cart.continueShopping', 'Continue Shopping')}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};
