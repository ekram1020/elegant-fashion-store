import React, { useState, useEffect } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useNavigate, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Toaster, toast } from 'react-hot-toast';
import { ShoppingBag, CheckCircle, ArrowLeft, ArrowRight, Truck } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCartStore, useOrderStore } from '@/stores';
import { checkoutSchema, type CheckoutFormData } from '@/features/checkout/schemas/checkoutSchema';

// Shipping Cost Constant
const SHOIPPING_COST = 50;

const CheckoutPage: React.FC = () => {
    const { t, i18n } = useTranslation();
    const isRTL = i18n.dir() === 'rtl';
    const navigate = useNavigate();

    // Stores
    const { items, totalPrice, clearCart } = useCartStore();
    const { placeOrder } = useOrderStore();

    // Local State
    const [isSuccess, setIsSuccess] = useState(false);
    const [discount, setDiscount] = useState(0);
    const [appliedPromo, setAppliedPromo] = useState('');
    const [orderId, setOrderId] = useState('');

    // Redirect if cart is empty
    useEffect(() => {
        if (items.length === 0 && !isSuccess) {
            navigate('/');
            toast.error(t('cart.emptyError', 'Your cart is empty'));
        }
    }, [items, navigate, isSuccess, t]);

    // Form Hook
    const {
        register,
        handleSubmit,
        watch,
        setError,
        clearErrors,
        formState: { errors, isSubmitting }
    } = useForm<CheckoutFormData>({
        resolver: zodResolver(checkoutSchema),
        defaultValues: {
            fullName: '',
            email: '',
            phone: '',
            city: '',
            address: '',
            promoCode: ''
        }
    });

    // Calculations
    const subtotal = totalPrice();
    const total = subtotal + SHOIPPING_COST - discount;

    // Promo Code Logic
    const handleApplyPromo = () => {
        const code = watch('promoCode')?.toUpperCase();
        if (code === 'SAVE10') {
            const discountAmount = subtotal * 0.10;
            setDiscount(discountAmount);
            setAppliedPromo(code);
            toast.success(t('checkout.promoApplied', 'Promo code applied!'));
            clearErrors('promoCode');
        } else {
            setDiscount(0);
            setAppliedPromo('');
            setError('promoCode', { type: 'manual', message: t('checkout.invalidPromo', 'Invalid promo code') });
        }
    };

    // Form Submission
    const onSubmit: SubmitHandler<CheckoutFormData> = async (data) => {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        const newOrderId = `#ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
        setOrderId(newOrderId);

        // Save Order
        placeOrder({
            id: newOrderId,
            customer: {
                fullName: data.fullName,
                email: data.email,
                phone: data.phone,
                city: data.city,
                address: data.address
            },
            items: [...items],
            subtotal,
            discount,
            shipping: SHOIPPING_COST,
            total,
            date: new Date().toISOString(),
            status: 'pending'
        });

        // Clear Cart
        clearCart();
        setIsSuccess(true);
        window.scrollTo(0, 0);
    };

    // currency formatter
    const formatPrice = (price: number) => {
        return new Intl.NumberFormat(isRTL ? 'ar-EG' : 'en-US', {
            style: 'currency',
            currency: 'EGP', // Changed to EGP per requirements
        }).format(price);
    };

    // Success View
    if (isSuccess) {
        return (
            <div className="min-h-screen bg-primary-50 flex items-center justify-center p-4">
                <div className="bg-white max-w-md w-full rounded-2xl shadow-soft-lg p-8 text-center animate-slide-up">
                    <div className="w-20 h-20 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6 text-success">
                        <CheckCircle className="w-10 h-10" />
                    </div>
                    <h1 className="text-3xl font-display font-bold text-primary-900 mb-2">
                        {t('checkout.thankYou', 'Thank You!')}
                    </h1>
                    <p className="text-neutral-500 mb-6">
                        {t('checkout.orderConfirmed', 'Your order has been placed successfully.')}
                    </p>

                    <div className="bg-neutral-50 rounded-xl p-4 mb-8 text-sm text-neutral-600">
                        <p className="mb-2 font-medium">Order ID: <span className="font-mono text-primary-700">{orderId}</span></p>
                        <p>We've sent a confirmation email to <span className="font-medium text-neutral-900">{watch('email')}</span></p>
                    </div>

                    <div className="flex flex-col gap-3">
                        <Button
                            fullWidth
                            size="lg"
                            variant="primary"
                            onClick={() => navigate('/track-order')}
                        >
                            {t('checkout.trackOrder', 'Track Your Order')}
                        </Button>
                        <Button
                            fullWidth
                            size="lg"
                            variant="outline"
                            onClick={() => navigate('/')}
                        >
                            {t('checkout.continueShopping', 'Continue Shopping')}
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    if (items.length === 0) return null; // Or loader

    return (
        <div className="min-h-screen bg-neutral-50/50 pb-20">
            <Toaster position={isRTL ? 'top-left' : 'top-right'} />

            {/* Header */}
            <header className="bg-white border-b border-neutral-100 sticky top-0 z-20">
                <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-primary-900 font-display font-bold text-xl">
                        <ShoppingBag className="w-6 h-6" />
                        <span>Modest.</span>
                    </Link>
                    <div className="text-sm font-medium text-neutral-500">
                        {t('checkout.secureCheckout', 'Secure Checkout')}
                    </div>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-start">
                    {/* Left Column: Form */}
                    <div className="lg:col-span-7 space-y-8">
                        <form id="checkout-form" onSubmit={handleSubmit(onSubmit)}>
                            {/* Shipping Info */}
                            <section className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100">
                                <h2 className="text-xl font-display font-semibold text-primary-900 mb-6 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">1</div>
                                    {t('checkout.shippingDetails', 'Shipping Details')}
                                </h2>

                                <div className="space-y-4">
                                    <Input
                                        label={t('checkout.fullName', 'Full Name')}
                                        placeholder="e.g. Sara Ahmed"
                                        error={errors.fullName?.message}
                                        {...register('fullName')}
                                    />

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <Input
                                            label={t('checkout.email', 'Email Address')}
                                            placeholder="e.g. sara@example.com"
                                            type="email"
                                            error={errors.email?.message}
                                            {...register('email')}
                                        />
                                        <Input
                                            label={t('checkout.phone', 'Phone Number')}
                                            placeholder="e.g. 010xxxxxxxx"
                                            type="tel"
                                            error={errors.phone?.message}
                                            {...register('phone')}
                                        />
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                        <div className="md:col-span-1">
                                            <Input
                                                label={t('checkout.city', 'City')}
                                                placeholder="e.g. Cairo"
                                                error={errors.city?.message}
                                                {...register('city')}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <Input
                                                label={t('checkout.address', 'Full Address')}
                                                placeholder="e.g. 15 Tahrir St, Downtown"
                                                error={errors.address?.message}
                                                {...register('address')}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Payment Method (Mock) */}
                            <section className="bg-white p-6 rounded-2xl shadow-sm border border-neutral-100 mt-6">
                                <h2 className="text-xl font-display font-semibold text-primary-900 mb-6 flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-primary-100 text-primary-700 flex items-center justify-center text-sm font-bold">2</div>
                                    {t('checkout.paymentMethod', 'Payment Method')}
                                </h2>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-3 p-4 border border-primary-200 bg-primary-50/50 rounded-xl cursor-pointer ring-1 ring-primary-500 transition-all">
                                        <input type="radio" name="payment" defaultChecked className="text-primary-600 focus:ring-primary-500" />
                                        <span className="font-medium text-primary-900">{t('checkout.cod', 'Cash on Delivery (COD)')}</span>
                                    </label>
                                    <label className="flex items-center gap-3 p-4 border border-neutral-200 rounded-xl cursor-not-allowed opacity-60">
                                        <input type="radio" name="payment" disabled />
                                        <span className="font-medium text-neutral-500">{t('checkout.card', 'Credit/Debit Card (Coming Soon)')}</span>
                                    </label>
                                </div>
                            </section>
                        </form>
                    </div>

                    {/* Right Column: Summary */}
                    <div className="lg:col-span-5 mt-8 lg:mt-0 sticky top-24">
                        <div className="bg-white p-6 rounded-2xl shadow-soft border border-neutral-100">
                            <h3 className="text-lg font-bold text-primary-900 mb-4">{t('checkout.orderSummary', 'Order Summary')}</h3>

                            {/* Items List (Scrollable if too long) */}
                            <div className="max-h-64 overflow-y-auto mb-6 pr-2 space-y-4 custom-scrollbar">
                                {items.map(item => (
                                    <div key={item.id} className="flex gap-3">
                                        <div className="h-16 w-12 flex-shrink-0 bg-neutral-50 rounded-md overflow-hidden border border-neutral-100">
                                            <img src={item.image} alt={item.name.en} className="h-full w-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <h4 className="text-sm font-medium text-neutral-900 line-clamp-1">{item.name[isRTL ? 'ar' : 'en']}</h4>
                                            <p className="text-xs text-neutral-500 mt-0.5">
                                                {item.selectedSize}
                                                {/* {item.selectedColor && ` / ${item.selectedColor}`} */}
                                            </p>
                                            <div className="flex justify-between items-center mt-1">
                                                <span className="text-xs text-neutral-500">Qty: {item.quantity}</span>
                                                <span className="text-sm font-medium text-neutral-900">{formatPrice(item.price * item.quantity)}</span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Promo Code Input */}
                            <div className="flex gap-2 mb-6">
                                <div className="flex-1">
                                    <Input
                                        placeholder="Promo Code"
                                        {...register('promoCode')}
                                        error={errors.promoCode?.message} // Doesn't render well inside flex, but Input component handles it
                                    />
                                </div>
                                <Button
                                    variant="secondary"
                                    onClick={handleApplyPromo}
                                    type="button"
                                    disabled={appliedPromo !== ''}
                                >
                                    {t('checkout.apply', 'Apply')}
                                </Button>
                            </div>

                            {/* Totals */}
                            <div className="space-y-3 border-t border-neutral-100 pt-4 text-sm text-neutral-600">
                                <div className="flex justify-between">
                                    <span>{t('cart.subtotal', 'Subtotal')}</span>
                                    <span className="font-medium text-neutral-900">{formatPrice(subtotal)}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="flex items-center gap-1.5">
                                        <Truck className="w-4 h-4" />
                                        {t('cart.shipping', 'Shipping')}
                                    </span>
                                    <span className="font-medium text-neutral-900">{formatPrice(SHOIPPING_COST)}</span>
                                </div>
                                {discount > 0 && (
                                    <div className="flex justify-between text-success">
                                        <span>{t('checkout.discount', 'Discount')}</span>
                                        <span className="font-medium">-{formatPrice(discount)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-lg font-bold text-primary-900 pt-3 border-t border-dashed border-neutral-200">
                                    <span>{t('cart.total', 'Total')}</span>
                                    <span>{formatPrice(total)}</span>
                                </div>
                            </div>

                            <Button
                                variant="primary"
                                size="lg"
                                fullWidth
                                className="mt-6 shadow-lg shadow-primary-500/20"
                                isLoading={isSubmitting}
                                onClick={handleSubmit(onSubmit)} // Trigger form submit from outside logic
                                rightIcon={isRTL ? <ArrowLeft className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
                            >
                                {t('checkout.placeOrder', 'Place Order')}
                            </Button>

                            <p className="text-xs text-neutral-400 text-center mt-4">
                                By placing your order, you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default CheckoutPage;
