import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatBDT(value: number) {
  return `৳${new Intl.NumberFormat('en-BD', { maximumFractionDigits: 0 }).format(value)}`;
}

export function formatBDTCompact(value: number) {
  if (value >= 10000000) return `৳${(value / 10000000).toFixed(1)} কোটি`;
  if (value >= 100000) return `৳${(value / 100000).toFixed(1)} লাখ`;
  if (value >= 1000) return `৳${(value / 1000).toFixed(1)}k`;
  return formatBDT(value);
}

export function formatDate(value: string) {
  return new Date(value).toLocaleDateString('en-BD', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}
