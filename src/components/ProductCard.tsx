import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { addToCart, Product } from '../store/cartSlice';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const dispatch = useDispatch();
  const { language } = useLanguage();

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden bg-white dark:bg-zinc-900 transition-all hover:shadow-xl"
    >
      <div className="aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img 
          src={product.images[0]} 
          alt={product.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-semibold text-lg line-clamp-1">{product.title}</h3>
          <span className="font-mono text-orange-500">${product.price}</span>
        </div>
        <p className="text-sm text-zinc-500 dark:text-zinc-400 line-clamp-2 mb-4 h-10">
          {product.description}
        </p>
        <div className="flex gap-2">
          <Link 
            to={`/product/${product.id}`}
            className="flex-1 text-center py-2 text-sm font-medium border border-zinc-200 dark:border-zinc-800 rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
          >
            {language === 'en' ? 'Details' : 'التفاصيل'}
          </Link>
          <button 
            onClick={() => dispatch(addToCart(product))}
            className="flex-1 py-2 text-sm font-medium bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg hover:opacity-90 transition-opacity"
          >
            {language === 'en' ? 'Add to Cart' : 'أضف للسلة'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
