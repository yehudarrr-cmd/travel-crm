import type { Lead, Task, TimelineEvent, KPIData } from '@/types';

export const mockKPIs: KPIData = {
  new_leads_today: 0,
  open_leads: 0,
  quotes_sent: 0,
  waiting_response: 0,
  deals_closed_month: 0,
  monthly_revenue: 0,
  active_trips: 0,
  tasks_today: 0,
};

export const mockLeads: Lead[] = [];

export const mockTasks: Task[] = [];

export const mockTimeline: TimelineEvent[] = [];

export const leadStatusData = [
  { name: 'חדש', value: 0, color: '#6366f1' },
  { name: 'ממתין לפרטים', value: 0, color: '#8b5cf6' },
  { name: 'בדיקת טיסות', value: 0, color: '#a78bfa' },
  { name: 'בדיקת מלונות', value: 0, color: '#06b6d4' },
  { name: 'הצעה נשלחה', value: 0, color: '#0ea5e9' },
  { name: 'ממתין לתגובה', value: 0, color: '#f59e0b' },
  { name: 'נסגר', value: 0, color: '#10b981' },
  { name: 'אבוד', value: 0, color: '#f43f5e' },
];

export const pipelineData = [
  { stage: 'New Lead', count: 0, value: 0 },
  { stage: 'Destination Research', count: 0, value: 0 },
  { stage: 'Offer Building', count: 0, value: 0 },
  { stage: 'Offer Sent', count: 0, value: 0 },
  { stage: 'Negotiation', count: 0, value: 0 },
  { stage: 'Closed', count: 0, value: 0 },
];
