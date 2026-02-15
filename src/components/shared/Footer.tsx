import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();
    const currentYear = new Date().getFullYear();

    return (
        <footer className="bg-neutral-800 text-neutral-200">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="text-xl font-display font-bold text-white mb-4">
                            {t('common.appName')}
                        </h3>
                        <p className="text-sm text-neutral-400">
                            {t('footer.subscribeText')}
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">{t('nav.shop')}</h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/new-arrivals"
                                    className="text-sm hover:text-primary-300 transition-colors"
                                >
                                    {t('nav.newArrivals')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/bestsellers"
                                    className="text-sm hover:text-primary-300 transition-colors"
                                >
                                    {t('nav.bestsellers')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/categories"
                                    className="text-sm hover:text-primary-300 transition-colors"
                                >
                                    {t('nav.categories')}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Customer Service */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">
                            {t('footer.customerService')}
                        </h4>
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    to="/contact"
                                    className="text-sm hover:text-primary-300 transition-colors"
                                >
                                    {t('nav.contact')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/privacy"
                                    className="text-sm hover:text-primary-300 transition-colors"
                                >
                                    {t('footer.privacyPolicy')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/terms"
                                    className="text-sm hover:text-primary-300 transition-colors"
                                >
                                    {t('footer.termsOfService')}
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/returns"
                                    className="text-sm hover:text-primary-300 transition-colors"
                                >
                                    {t('footer.returnPolicy')}
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-semibold mb-4">
                            {t('footer.newsletter')}
                        </h4>
                        <form className="space-y-2">
                            <input
                                type="email"
                                placeholder={t('auth.email')}
                                className="w-full px-4 py-2 rounded-lg bg-neutral-700 text-white placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
                            />
                            <button
                                type="submit"
                                className="w-full px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors font-medium"
                            >
                                {t('footer.subscribe')}
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom */}
                <div className="border-t border-neutral-700 mt-8 pt-8 text-center">
                    <p className="text-sm text-neutral-400">
                        © {currentYear} {t('common.appName')}. {t('footer.copyright').split('©')[1].split(t('common.appName'))[1]}
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
