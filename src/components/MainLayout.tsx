import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { ShoppingCart, Sun, Moon, Languages, LogOut } from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';
import { useSelector } from 'react-redux';
import { RootState } from '../store/store';
import { useLanguage } from '../context/LanguageContext';
import { useAuthStore } from '../store/useAuthStore';

export default function MainLayout() {
  const { theme, toggleTheme } = useThemeStore();
  const { language, toggleLanguage } = useLanguage();
  const cartCount = useSelector((state: RootState) => state.cart.cartItems.length);
  const { token, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen transition-colors duration-300 bg-zinc-50 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
      <nav className="fixed top-0 w-full z-50 border-b bg-white/80 border-zinc-200 dark:bg-zinc-900/80 dark:border-zinc-800 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link to="/" className="text-xl font-bold tracking-tighter">
              {language === 'en' ? 'STORE' : 'المتجر'}
            </Link>
            <div className="hidden md:flex items-center gap-6 text-sm font-medium">
              <Link to="/" className="hover:opacity-70 transition-opacity">
                {language === 'en' ? 'Home' : 'الرئيسية'}
              </Link>
              <Link to="/cart" className="hover:opacity-70 transition-opacity flex items-center gap-2">
                {language === 'en' ? 'Cart' : 'السلة'}
                {cartCount > 0 && (
                  <span className="bg-orange-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">
                    {cartCount}
                  </span>
                )}
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button onClick={toggleLanguage} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors">
              <Languages size={20} />
            </button>
            <button onClick={toggleTheme} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors">
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            {token ? (
              <button onClick={handleLogout} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors">
                <LogOut size={20} />
              </button>
            ) : (
              <Link to="/login" className="text-sm font-medium hover:opacity-70">
                {language === 'en' ? 'Login' : 'تسجيل الدخول'}
              </Link>
            )}
          </div>
        </div>
      </nav>

      <main className="pt-24 pb-12 max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <p className="text-sm font-mono opacity-50 uppercase tracking-widest">
            {language === 'en' ? 'Welcome' : 'مرحباً'}
          </p>
        </div>
        <Outlet />
      </main>
    </div>
  );
}
