import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Menu, X, Search, Globe } from 'lucide-react';
import { useCartStore, useWishlistStore, useUIStore } from '@/stores';
import { Badge } from '@/components/ui/Badge';

const Navbar: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    const { totalItemsCount } = useCartStore();
    const { count: wishlistCount } = useWishlistStore();
    const { toggleCart } = useUIStore();

    const isRTL = i18n.dir() === 'rtl';

    // Handle scroll for glassmorphism enhancement
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleLanguage = () => {
        const newLang = i18n.language === 'en' ? 'ar' : 'en';
        i18n.changeLanguage(newLang);
    };

    const navLinks = [
        { name: t('nav.newArrivals', 'New Arrivals'), path: '/#new-arrivals' },
        { name: t('nav.collections', 'Collections'), path: '/#collections' },
        { name: t('nav.about', 'About'), path: '/#about' },
    ];

    return (
        <nav
            className={`sticky top-0 z-50 w-full transition-all duration-300 ${isScrolled ? 'bg-white/70 backdrop-blur-lg shadow-sm' : 'bg-white/70 backdrop-blur-md'
                }`}
        >
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo - Left (RTL: Right) */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link to="/" className="font-serif text-3xl font-bold tracking-tighter text-neutral-900">
                            ELEGANCE
                        </Link>
                    </div>

                    {/* Navigation Links - Center (Hidden on Mobile) */}
                    <div className="hidden md:flex items-center justify-center space-x-8 rtl:space-x-reverse flex-1 px-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-sm font-medium text-neutral-600 hover:text-neutral-900 hover:underline underline-offset-8 decoration-2 transition-all"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>

                    {/* Icons - Right (RTL: Left) */}
                    <div className="flex items-center gap-1 sm:gap-2">
                        {/* Search */}
                        <button className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors">
                            <Search className="w-5 h-5 sm:w-6 sm:h-6" />
                        </button>

                        {/* Language Toggle */}
                        <button
                            onClick={toggleLanguage}
                            className="p-2 text-neutral-600 hover:text-neutral-900 transition-colors group relative"
                            title={i18n.language === 'en' ? 'العربية' : 'English'}
                        >
                            <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
                            <span className="absolute -bottom-1 -right-1 text-[8px] font-bold bg-neutral-100 px-1 rounded uppercase">
                                {i18n.language}
                            </span>
                        </button>

                        {/* Wishlist */}
                        <Link to="/wishlist" className="relative p-2 text-neutral-600 hover:text-red-500 transition-colors">
                            <Heart className={`w-5 h-5 sm:w-6 sm:h-6 ${wishlistCount() > 0 ? 'fill-red-500 text-red-500' : ''}`} />
                            {wishlistCount() > 0 && (
                                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white ring-2 ring-white">
                                    {wishlistCount()}
                                </span>
                            )}
                        </Link>

                        {/* Cart */}
                        <button
                            onClick={toggleCart}
                            className="relative p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
                        >
                            <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6" />
                            {totalItemsCount() > 0 && (
                                <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-white">
                                    {totalItemsCount()}
                                </span>
                            )}
                        </button>

                        {/* Mobile Menu Button */}
                        <button
                            className="md:hidden p-2 text-neutral-600 hover:text-neutral-900 transition-colors"
                            onClick={() => setIsMobileMenuOpen(true)}
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
                        />

                        {/* Menu Panel */}
                        <motion.div
                            initial={{ x: isRTL ? '100%' : '-100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: isRTL ? '100%' : '-100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className={`fixed inset-y-0 ${isRTL ? 'right-0' : 'left-0'} w-full max-w-xs bg-white shadow-2xl z-[70] flex flex-col`}
                        >
                            <div className="p-6 flex items-center justify-between border-b">
                                <span className="font-serif text-2xl font-bold">ELEGANCE</span>
                                <button
                                    onClick={() => setIsMobileMenuOpen(false)}
                                    className="p-2 text-neutral-400 hover:text-neutral-900"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto py-8 px-6">
                                <ul className="space-y-6">
                                    {navLinks.map((link) => (
                                        <li key={link.name}>
                                            <Link
                                                to={link.path}
                                                onClick={() => setIsMobileMenuOpen(false)}
                                                className="block text-lg font-medium text-neutral-800 hover:text-neutral-900 transition-colors"
                                            >
                                                {link.name}
                                            </Link>
                                        </li>
                                    ))}
                                    <li>
                                        <Link
                                            to="/wishlist"
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className="flex items-center justify-between text-lg font-medium text-neutral-800"
                                        >
                                            <div className="flex items-center gap-2">
                                                <Heart className="w-5 h-5" />
                                                <span>{t('nav.wishlist', 'Wishlist')}</span>
                                            </div>
                                            {wishlistCount() > 0 && (
                                                <Badge variant="secondary" className="bg-red-50 text-red-600 border-red-100">
                                                    {wishlistCount()}
                                                </Badge>
                                            )}
                                        </Link>
                                    </li>
                                </ul>
                            </div>

                            <div className="p-6 border-t mt-auto">
                                <button
                                    onClick={() => {
                                        toggleLanguage();
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="w-full py-3 px-4 bg-neutral-50 rounded-xl flex items-center justify-between text-neutral-700 font-medium"
                                >
                                    <div className="flex items-center gap-2">
                                        <Globe className="w-5 h-5" />
                                        <span>{i18n.language === 'en' ? 'Arabic' : 'English'}</span>
                                    </div>
                                    <span className="text-xs font-bold uppercase py-1 px-2 bg-white rounded border">
                                        {i18n.language === 'en' ? 'AR' : 'EN'}
                                    </span>
                                </button>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;

