import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/components/shared/LanguageSwitcher';

const Header = () => {
    const { t } = useTranslation();

    return (
        <header className="bg-white shadow-soft sticky top-0 z-50">
            <div className="container mx-auto px-4 py-4">
                <div className="flex items-center justify-between">
                    {/* Logo */}
                    <Link to="/" className="text-2xl font-display font-bold text-primary-700">
                        {t('common.appName')}
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
                        <Link
                            to="/"
                            className="text-neutral-700 hover:text-primary-600 transition-colors font-medium"
                        >
                            {t('nav.home')}
                        </Link>
                        <Link
                            to="/shop"
                            className="text-neutral-700 hover:text-primary-600 transition-colors font-medium"
                        >
                            {t('nav.shop')}
                        </Link>
                        <Link
                            to="/new-arrivals"
                            className="text-neutral-700 hover:text-primary-600 transition-colors font-medium"
                        >
                            {t('nav.newArrivals')}
                        </Link>
                        <Link
                            to="/bestsellers"
                            className="text-neutral-700 hover:text-primary-600 transition-colors font-medium"
                        >
                            {t('nav.bestsellers')}
                        </Link>
                        <Link
                            to="/about"
                            className="text-neutral-700 hover:text-primary-600 transition-colors font-medium"
                        >
                            {t('nav.about')}
                        </Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center space-x-4 rtl:space-x-reverse">
                        <LanguageSwitcher />

                        <Link
                            to="/wishlist"
                            className="text-neutral-700 hover:text-primary-600 transition-colors"
                            aria-label={t('nav.wishlist')}
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                                />
                            </svg>
                        </Link>

                        <Link
                            to="/cart"
                            className="text-neutral-700 hover:text-primary-600 transition-colors relative"
                            aria-label={t('nav.cart')}
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                                />
                            </svg>
                            {/* Cart count badge - will be connected to cart state later */}
                            <span className="absolute -top-2 -right-2 bg-secondary-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                                0
                            </span>
                        </Link>

                        <Link
                            to="/account"
                            className="text-neutral-700 hover:text-primary-600 transition-colors"
                            aria-label={t('nav.account')}
                        >
                            <svg
                                className="w-6 h-6"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
