import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { LeadStatus, PipelineStage, LeadSource } from '@/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number, currency = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(dateString: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(dateString));
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  if (diffDays < 7) return `${diffDays}d ago`;
  return formatDate(dateString);
}

export const statusConfig: Record<LeadStatus, { label: string; color: string; bg: string }> = {
  new: { label: 'חדש', color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20' },
  waiting_details: { label: 'ממתין לפרטים', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20' },
  checking_flights: { label: 'בדיקת טיסות', color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20' },
  checking_hotels: { label: 'בדיקת מלונות', color: 'text-sky-400', bg: 'bg-sky-500/10 border-sky-500/20' },
  quote_sent: { label: 'הצעה נשלחה', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/20' },
  waiting_response: { label: 'ממתין לתגובה', color: 'text-amber-400', bg: 'bg-amber-500/10 border-amber-500/20' },
  closed: { label: 'נסגר', color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20' },
  lost: { label: 'אבוד', color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20' },
};

export const sourceConfig: Record<LeadSource, { label: string; icon: string }> = {
  website: { label: 'אתר', icon: '🌐' },
  referral: { label: 'המלצה', icon: '👥' },
  facebook: { label: 'פייסבוק', icon: '📘' },
  instagram: { label: 'אינסטגרם', icon: '📸' },
  whatsapp: { label: 'וואטסאפ', icon: '💬' },
  phone: { label: 'טלפון', icon: '📞' },
  email: { label: 'אימייל', icon: '📧' },
  walk_in: { label: 'הגיע פיזית', icon: '🚶' },
};

export const pipelineConfig: Record<PipelineStage, { label: string; step: number }> = {
  new_lead: { label: 'ליד חדש', step: 1 },
  destination_research: { label: 'מחקר יעד', step: 2 },
  offer_building: { label: 'בניית הצעה', step: 3 },
  offer_sent: { label: 'הצעה נשלחה', step: 4 },
  negotiation: { label: 'משא ומתן', step: 5 },
  closed: { label: 'נסגר', step: 6 },
};
