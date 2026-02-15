import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet } from 'react-router-dom';
import Footer from '@/components/shared/Footer';
import BackToTop from '@/components/ui/BackToTop';

const MainLayout = () => {
    const { i18n } = useTranslation();
    const currentLanguage = i18n.language;
    const isRTL = currentLanguage === 'ar';

    useEffect(() => {
        // Set document direction based on language
        document.documentElement.dir = isRTL ? 'rtl' : 'ltr';

        // Set document lang attribute
        document.documentElement.lang = currentLanguage;

        // Add RTL class to body for additional styling if needed
        if (isRTL) {
            document.body.classList.add('rtl');
            document.body.classList.remove('ltr');
        } else {
            document.body.classList.add('ltr');
            document.body.classList.remove('rtl');
        }
    }, [isRTL, currentLanguage]);

    return (
        <div className="min-h-screen flex flex-col bg-neutral-50 font-sans">
            <main className="flex-grow">
                <Outlet />
            </main>
            <Footer />
            <BackToTop />
        </div>
    );
};

export default MainLayout;
