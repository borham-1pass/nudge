import { clsx, type ClassValue } from 'clsx'
import { format, formatDistanceToNow } from 'date-fns'
import { ar } from 'date-fns/locale'

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}

export function formatSAR(amount: number): string {
  return new Intl.NumberFormat('ar-SA', {
    style:    'currency',
    currency: 'SAR',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string | Date): string {
  return format(new Date(date), 'dd MMM yyyy', { locale: ar })
}

export function formatTime(date: string | Date): string {
  return format(new Date(date), 'hh:mm a', { locale: ar })
}

export function formatDatetime(date: string | Date): string {
  return format(new Date(date), 'dd MMM yyyy • hh:mm a', { locale: ar })
}

export function timeAgo(date: string | Date): string {
  return formatDistanceToNow(new Date(date), { addSuffix: true, locale: ar })
}

export const BOOKING_STATUS_LABELS: Record<string, string> = {
  PENDING:    'معلق',
  CONFIRMED:  'مؤكد',
  CHECKED_IN: 'وصل',
  COMPLETED:  'مكتمل',
  CANCELLED:  'ملغي',
  NO_SHOW:    'لم يحضر',
}

export const BOOKING_STATUS_COLORS: Record<string, string> = {
  PENDING:    'bg-amber-500/15 text-amber-400 border-amber-500/20',
  CONFIRMED:  'bg-accent-500/15 text-accent-400 border-accent-500/20',
  CHECKED_IN: 'bg-blue-500/15 text-blue-400 border-blue-500/20',
  COMPLETED:  'bg-neutral-500/15 text-neutral-400 border-neutral-500/20',
  CANCELLED:  'bg-red-500/15 text-red-400 border-red-500/20',
  NO_SHOW:    'bg-orange-500/15 text-orange-400 border-orange-500/20',
}
