import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Package, Truck, CheckCircle, Clock, MessageCircle } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Badge } from '@/components/ui/Badge';
import { useOrderStore, type Order } from '@/stores';

const steps = [
    { id: 'pending', label: 'Order Placed', icon: Clock },
    { id: 'processing', label: 'Processing', icon: Package },
    { id: 'shipped', label: 'Shipped', icon: Truck },
    { id: 'delivered', label: 'Delivered', icon: CheckCircle },
];

const TrackOrderPage: React.FC = () => {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.dir() === 'rtl';
    const { getOrderById, getLastOrder } = useOrderStore();

    const [searchQuery, setSearchQuery] = useState('');
    const [order, setOrder] = useState<Order | undefined>(undefined);
    const [error, setError] = useState('');

    // Load last order on mount
    useEffect(() => {
        const lastOrder = getLastOrder();
        if (lastOrder) {
            setOrder(lastOrder);
            setSearchQuery(lastOrder.id);
        }
    }, [getLastOrder]);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!searchQuery.trim()) return;

        const foundOrder = getOrderById(searchQuery);
        if (foundOrder) {
            setOrder(foundOrder);
        } else {
            setOrder(undefined);
            setError(t('tracking.notFound', 'Order not found. Please check the ID.'));
        }
    };

    // Determine active step index
    const getActiveStepIndex = (status: string) => {
        return steps.findIndex(s => s.id === status);
    };

    const activeStepIndex = order ? getActiveStepIndex(order.status) : 0;
    // For demo purposes, let's treat 'pending' as index 0, but maybe visualize it as partially complete if we want 'Processing' to be next?
    // Actually, let's map generic status to steps. If status is 'pending', step 0 is active.

    // Format Price
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat(isRTL ? 'ar-EG' : 'en-US', {
            style: 'currency',
            currency: 'EGP',
        }).format(price);
    };

    return (
        <div className="min-h-screen bg-neutral-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto space-y-8">

                {/* Header & Search */}
                <div className="text-center space-y-4">
                    <h1 className="text-3xl font-display font-bold text-primary-900">
                        {t('tracking.title', 'Track Your Order')}
                    </h1>
                    <p className="text-neutral-500 max-w-md mx-auto">
                        {t('tracking.subtitle', 'Enter your order ID covering to see the current status of your shipment.')}
                    </p>

                    <form onSubmit={handleSearch} className="flex gap-2 max-w-md mx-auto mt-6">
                        <Input
                            placeholder="#ORD-2026-XXXX"
                            value={searchQuery}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchQuery(e.target.value)}
                            className="bg-white"
                        />
                        <Button type="submit" variant="primary">
                            {t('common.search', 'Track')}
                        </Button>
                    </form>
                    {error && <p className="text-error text-sm">{error}</p>}
                </div>

                {order ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-2xl shadow-soft border border-neutral-100 overflow-hidden"
                    >
                        {/* Order Header */}
                        <div className="p-6 border-b border-neutral-100 flex flex-wrap justify-between items-center gap-4 bg-primary-50/30">
                            <div>
                                <p className="text-sm text-neutral-500">{t('tracking.orderId', 'Order ID')}</p>
                                <p className="text-xl font-bold text-primary-900 font-mono">{order.id}</p>
                            </div>
                            <div>
                                <p className="text-sm text-neutral-500">{t('tracking.date', 'Order Date')}</p>
                                <p className="font-medium text-neutral-900">
                                    {new Date(order.date).toLocaleDateString(isRTL ? 'ar-EG' : 'en-US', {
                                        year: 'numeric', month: 'long', day: 'numeric'
                                    })}
                                </p>
                            </div>
                            <Badge variant={order.status === 'delivered' ? 'success' : 'secondary'} className="px-3 py-1 capitalize">
                                {order.status}
                            </Badge>
                        </div>

                        {/* Timeline */}
                        <div className="p-8">
                            <div className="relative">
                                {/* Connecting Line Background */}
                                <div className={`absolute top-1/2 left-0 w-full h-1 bg-neutral-100 -translate-y-1/2 rounded-full ${isRTL ? 'right-0' : 'left-0'}`} />

                                {/* Active Line Progress */}
                                <motion.div
                                    className={`absolute top-1/2 h-1 bg-primary-500 -translate-y-1/2 rounded-full ${isRTL ? 'right-0' : 'left-0'}`}
                                    initial={{ width: '0%' }}
                                    animate={{ width: `${(activeStepIndex / (steps.length - 1)) * 100}%` }}
                                    transition={{ duration: 1, delay: 0.2 }}
                                />

                                {/* Steps */}
                                <div className="relative flex justify-between">
                                    {steps.map((step, index) => {
                                        const StepIcon = step.icon;
                                        const isActive = index <= activeStepIndex;
                                        const isCurrent = index === activeStepIndex;

                                        return (
                                            <div key={step.id} className="flex flex-col items-center gap-3 relative group">
                                                <motion.div
                                                    initial={{ scale: 0.8, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    transition={{ delay: index * 0.2 }}
                                                    className={`
                                                        w-10 h-10 rounded-full flex items-center justify-center z-10 border-4 transition-colors duration-300
                                                        ${isActive ? 'bg-primary-500 border-primary-100 text-white' : 'bg-white border-neutral-100 text-neutral-300'}
                                                        ${isCurrent ? 'ring-4 ring-primary-500/20' : ''}
                                                    `}
                                                >
                                                    <StepIcon className="w-5 h-5" />
                                                </motion.div>
                                                <p className={`
                                                    text-xs md:text-sm font-medium absolute -bottom-8 whitespace-nowrap transition-colors
                                                    ${isActive ? 'text-primary-900' : 'text-neutral-400'}
                                                `}>
                                                    {t(`tracking.status.${step.id}`, step.label)}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Order Details & Items */}
                        <div className="p-6 grid md:grid-cols-2 gap-8 border-t border-neutral-100 mt-8">
                            <div>
                                <h3 className="text-lg font-bold text-primary-900 mb-4">{t('tracking.items', 'Items in Shipment')}</h3>
                                <ul className="space-y-4">
                                    {order.items.map((item, idx) => (
                                        <li key={`${item.id}-${idx}`} className="flex gap-4">
                                            <div className="w-16 h-20 bg-neutral-50 rounded-lg overflow-hidden flex-shrink-0 border border-neutral-100">
                                                <img src={item.image} alt={item.name.en} className="w-full h-full object-cover" />
                                            </div>
                                            <div>
                                                <p className="font-medium text-neutral-900 line-clamp-1">{item.name[isRTL ? 'ar' : 'en']}</p>
                                                <p className="text-sm text-neutral-500">
                                                    {t('common.size', 'Size')}: {item.selectedSize}
                                                    {/* | {t('common.color', 'Color')}: {item.selectedColor} */}
                                                </p>
                                                <p className="text-sm text-neutral-500">Qty: {item.quantity}</p>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-bold text-primary-900 mb-4">{t('tracking.summary', 'Order Info')}</h3>
                                    <div className="bg-neutral-50 rounded-xl p-4 space-y-2 text-sm">
                                        <div className="flex justify-between">
                                            <span className="text-neutral-500">{t('checkout.fullName', 'Customer')}</span>
                                            <span className="font-medium text-neutral-900">{order.customer.fullName}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-neutral-500">{t('checkout.address', 'Shipping Address')}</span>
                                            <span className="font-medium text-neutral-900 text-right max-w-[200px] truncate">{order.customer.address}, {order.customer.city}</span>
                                        </div>
                                        <div className="pt-2 mt-2 border-t border-neutral-200 flex justify-between font-bold text-primary-900">
                                            <span>{t('cart.total', 'Total')}</span>
                                            <span>{formatPrice(order.total)}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Help Section */}
                                <div className="bg-secondary-50 rounded-xl p-4 flex items-center justify-between">
                                    <div>
                                        <p className="font-bold text-secondary-900">{t('tracking.needHelp', 'Need Help?')}</p>
                                        <p className="text-xs text-secondary-600">{t('tracking.contactSupport', 'Contact our support team anytime.')}</p>
                                    </div>
                                    <Button
                                        size="sm"
                                        className="bg-[#25D366] hover:bg-[#128C7E] text-white border-none"
                                        leftIcon={<MessageCircle className="w-4 h-4" />}
                                        onClick={() => window.open('https://wa.me/1234567890', '_blank')}
                                    >
                                        WhatsApp
                                    </Button>
                                </div>
                            </div>
                        </div>

                    </motion.div>
                ) : (
                    !error && (
                        <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-neutral-200">
                            <Package className="w-12 h-12 text-neutral-300 mx-auto mb-4" />
                            <p className="text-neutral-500">{t('tracking.enterId', 'Enter your Order ID above to see status.')}</p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
};

export default TrackOrderPage;
