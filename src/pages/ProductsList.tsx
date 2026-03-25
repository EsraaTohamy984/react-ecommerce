import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product } from '../store/cartSlice';
import { useLanguage } from '../context/LanguageContext';
import { translateCategory } from '../lib/utils';
import { Loader2, AlertCircle } from 'lucide-react';

export default function ProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const { language } = useLanguage();

  const categoryFilter = searchParams.get('category');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('https://api.escuelajs.co/api/v1/products');
        if (!response.ok) throw new Error('Failed to fetch products');
        const data = await response.json();
        setProducts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const filteredProducts = categoryFilter 
    ? products.filter(p => p.category.name.toLowerCase() === categoryFilter.toLowerCase())
    : products;

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4">
        <Loader2 className="animate-spin text-orange-500" size={40} />
        <p className="text-sm font-mono uppercase tracking-widest opacity-50">
          {language === 'en' ? 'Loading Products...' : 'جاري التحميل...'}
        </p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-4 text-red-500">
        <AlertCircle size={40} />
        <p className="font-medium">{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="px-4 py-2 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 rounded-lg text-sm"
        >
          {language === 'en' ? 'Try Again' : 'حاول مرة أخرى'}
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <h1 className="text-4xl font-bold tracking-tighter">
          {categoryFilter 
            ? `${language === 'en' ? 'Browsing' : 'تصفح'}: ${translateCategory(categoryFilter, language)}`
            : (language === 'en' ? 'All Products' : 'جميع المنتجات')}
        </h1>
        
        <div className="flex flex-wrap gap-2">
          <button 
            onClick={() => setSearchParams({})}
            className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${!categoryFilter ? 'bg-orange-500 text-white' : 'bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700'}`}
          >
            {language === 'en' ? 'All' : 'الكل'}
          </button>
          {['Electronics', 'Clothes', 'Shoes', 'Furniture'].map((cat) => (
            <button 
              key={cat}
              onClick={() => setSearchParams({ category: cat.toLowerCase() })}
              className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${categoryFilter === cat.toLowerCase() ? 'bg-orange-500 text-white' : 'bg-zinc-200 dark:bg-zinc-800 hover:bg-zinc-300 dark:hover:bg-zinc-700'}`}
            >
              {translateCategory(cat, language)}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
