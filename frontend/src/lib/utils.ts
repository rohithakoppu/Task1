import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatDate = (date: string) => {
  return new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });
};

export const formatMonthYear = (date: string) => {
  return new Date(date).toLocaleDateString('en-IN', { year: 'numeric', month: 'long' });
};

export const truncate = (str: string, n: number) => (str.length > n ? str.slice(0, n - 1) + '…' : str);

export const getCategoryColor = (category: string): string => {
  const colors: Record<string, string> = {
    'Programming Languages': '#F89820',
    'Web Development': '#3B82F6',
    'Backend': '#10B981',
    'Database': '#F59E0B',
    'AI/ML': '#D6447D',
    'Tools': '#9C2F55',
    'Core Subjects': '#60A5FA',
    'Other': '#9CA3AF',
    'Full Stack': '#D6447D',
    'Frontend': '#3B82F6',
    'Mobile': '#10B981',
    'UI Design': '#9C2F55',
  };
  return colors[category] || '#9CA3AF';
};

export const PROFILE_IMAGE = '/profile.png';

export const PROFILE_IMAGE_FULL = '/profile.png';
