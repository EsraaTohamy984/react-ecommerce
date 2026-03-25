import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { RootState } from '../store/store';
import { removeFromCart } from '../store/cartSlice';
import { useLanguage } from '../context/LanguageContext';
import { Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';

export default function Cart() {
  const cartItems = useSelector((state: RootState) => state.cart.cartItems);
  const dispatch = useDispatch();
  const { language } = useLanguage();

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  if (cartItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-6 text-center">
        <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-800 rounded-full flex items-center justify-center">
          <ShoppingBag size={40} className="opacity-20" />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-2">
            {language === 'en' ? 'Your cart is empty' : 'سلة التسوق فارغة'}
          </h2>
          <p className="text-zinc-500 dark:text-zinc-400 max-w-xs mx-auto">
            {language === 'en' 
              ? 'Looks like you haven\'t added anything yet. Start exploring our collection!' 
              : 'يبدو أنك لم تضف أي شيء بعد. ابدأ باستكشاف مجموعتنا!'}
          </p>
        </div>
        <Link 
          to="/" 
          className="bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 px-8 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-opacity"
        >
          {language === 'en' ? 'Start Shopping' : 'ابدأ التسوق'}
          <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-6">
        <h1 className="text-4xl font-bold tracking-tighter mb-8">
          {language === 'en' ? 'Your Cart' : 'سلة التسوق'}
        </h1>
        <div className="space-y-4">
          <AnimatePresence mode="popLayout">
            {cartItems.map((item, index) => (
              <motion.div 
                key={`${item.id}-${index}`}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl"
              >
                <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-zinc-100 dark:bg-zinc-800">
                  <img src={item.images[0]} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-lg truncate">{item.title}</h3>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-1">{item.description}</p>
                  <p className="font-mono text-orange-500 mt-1">${item.price}</p>
                </div>
                <button 
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-full transition-colors"
                >
                  <Trash2 size={20} />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <div className="lg:col-span-1">
        <div className="sticky top-24 p-6 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl space-y-6">
          <h2 className="text-xl font-bold tracking-tight">
            {language === 'en' ? 'Order Summary' : 'ملخص الطلب'}
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="opacity-60">{language === 'en' ? 'Subtotal' : 'المجموع الفرعي'}</span>
              <span className="font-mono">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span className="opacity-60">{language === 'en' ? 'Shipping' : 'الشحن'}</span>
              <span className="font-mono text-green-500">FREE</span>
            </div>
            <div className="border-t border-zinc-200 dark:border-zinc-800 pt-4 mt-4 flex justify-between text-lg font-bold">
              <span>{language === 'en' ? 'Total' : 'الإجمالي'}</span>
              <span className="font-mono text-orange-500">${total.toFixed(2)}</span>
            </div>
          </div>
          <button className="w-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 py-4 rounded-xl font-bold hover:opacity-90 transition-opacity">
            {language === 'en' ? 'Checkout' : 'الدفع'}
          </button>
        </div>
      </div>
    </div>
  );
}
