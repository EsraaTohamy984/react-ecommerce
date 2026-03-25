import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const categoryTranslations: Record<string, string> = {
  electronics: 'إلكترونيات',
  clothes: 'ملابس',
  shoes: 'أحذية',
  furniture: 'أثاث',
  miscellaneous: 'متنوعات',
  others: 'أخرى',
};

export function translateCategory(name: string, language: 'en' | 'ar'): string {
  if (language === 'en') return name;
  return categoryTranslations[name.toLowerCase()] ?? name;
}
