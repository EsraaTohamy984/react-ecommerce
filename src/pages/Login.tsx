import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useAuthStore } from '../store/useAuthStore';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'motion/react';
import { Mail, Lock, Loader2 } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function Login() {
  const { login } = useAuthStore();
  const navigate = useNavigate();
  const { language } = useLanguage();
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log('Form Data:', data);
    login('fake-jwt-token-123');
    setIsSubmitting(false);
    navigate('/');
  };

  return (
    <div className="max-w-md mx-auto py-12">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white dark:bg-zinc-900 p-8 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tighter mb-2">
            {language === 'en' ? 'Welcome Back' : 'مرحباً بعودتك'}
          </h1>
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {language === 'en' ? 'Enter your credentials to access your account' : 'أدخل بياناتك للوصول إلى حسابك'}
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest opacity-50 px-1">
              {language === 'en' ? 'Email Address' : 'البريد الإلكتروني'}
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                {...register('email')}
                type="email"
                placeholder="name@example.com"
                className={`w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-800 border rounded-xl outline-none transition-all ${errors.email ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-700 focus:border-orange-500'}`}
              />
            </div>
            {errors.email && (
              <p className="text-xs text-red-500 font-medium px-1">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-xs font-bold uppercase tracking-widest opacity-50 px-1">
              {language === 'en' ? 'Password' : 'كلمة المرور'}
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={18} />
              <input 
                {...register('password')}
                type="password"
                placeholder="••••••••"
                className={`w-full pl-10 pr-4 py-3 bg-zinc-50 dark:bg-zinc-800 border rounded-xl outline-none transition-all ${errors.password ? 'border-red-500' : 'border-zinc-200 dark:border-zinc-700 focus:border-orange-500'}`}
              />
            </div>
            {errors.password && (
              <p className="text-xs text-red-500 font-medium px-1">{errors.password.message}</p>
            )}
          </div>

          <button 
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : (language === 'en' ? 'Sign In' : 'تسجيل الدخول')}
          </button>
        </form>
      </motion.div>
    </div>
  );
}
