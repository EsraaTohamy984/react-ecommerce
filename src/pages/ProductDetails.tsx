import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Product } from '../store/cartSlice';
import { useLanguage } from '../context/LanguageContext';
import { translateCategory } from '../lib/utils';
import { Loader2, AlertCircle, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { motion } from 'motion/react';

export default function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { language } = useLanguage();
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        const response = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
        if (!response.ok) throw new Error('Product not found');
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="animate-spin text-orange-500" size={40} />
        <p className="text-sm font-mono uppercase tracking-widest opacity-50">
          {language === 'en' ? `Fetching detailed data for Product ID: ${id}` : `جاري جلب البيانات للمنتج: ${id}`}
        </p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-red-500">
        <AlertCircle size={40} />
        <p className="font-medium">{error || 'Product not found'}</p>
        <button 
          onClick={() => navigate('/')}
          className="px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg text-sm"
        >
          {language === 'en' ? 'Back to Home' : 'العودة للرئيسية'}
        </button>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="grid grid-cols-1 md:grid-cols-2 gap-12"
    >
      <div className="space-y-4">
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-medium opacity-50 hover:opacity-100 transition-opacity mb-4"
        >
          <ArrowLeft size={16} />
          {language === 'en' ? 'Back' : 'عودة'}
        </button>
        <div className="aspect-square rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
          <img 
            src={product.images[0]} 
            alt={product.title}
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="grid grid-cols-3 gap-4">
          {product.images.slice(1, 4).map((img, i) => (
            <div key={i} className="aspect-square rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
              <img src={img} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center">
        <div className="mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-500 mb-2 block">
            {translateCategory(product.category.name, language)}
          </span>
          <h1 className="text-5xl font-bold tracking-tighter mb-4">{product.title}</h1>
          <p className="text-3xl font-mono text-zinc-900 dark:text-zinc-100">${product.price}</p>
        </div>

        <div className="space-y-6 mb-12">
          <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed text-lg">
            {product.description}
          </p>
          <div className="flex items-center gap-2 text-sm">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="font-medium text-green-600 dark:text-green-400">
              {language === 'en' ? 'In Stock' : 'متوفر في المخزن'}
            </span>
          </div>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={() => dispatch(addToCart(product))}
            className="flex-1 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
          >
            <ShoppingCart size={20} />
            {language === 'en' ? 'Add to Cart' : 'أضف للسلة'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
