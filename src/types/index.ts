export type LeadStatus =
  | 'new'
  | 'waiting_details'
  | 'checking_flights'
  | 'checking_hotels'
  | 'quote_sent'
  | 'waiting_response'
  | 'closed'
  | 'lost';

export type PipelineStage =
  | 'new_lead'
  | 'destination_research'
  | 'offer_building'
  | 'offer_sent'
  | 'negotiation'
  | 'closed';

export type LeadSource =
  | 'website'
  | 'referral'
  | 'facebook'
  | 'instagram'
  | 'whatsapp'
  | 'phone'
  | 'email'
  | 'walk_in';

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  destination: string;
  departure_date: string;
  return_date?: string;
  travelers: number;
  budget?: number;
  currency?: string;
  source: LeadSource;
  status: LeadStatus;
  pipeline_stage: PipelineStage;
  assigned_to?: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  passport_number?: string;
  passport_expiry?: string;
  date_of_birth?: string;
  address?: string;
  notes?: string;
  total_trips: number;
  total_revenue: number;
  created_at: string;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  lead_id?: string;
  customer_id?: string;
  type: 'follow_up' | 'call' | 'email' | 'meeting' | 'other';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  due_date: string;
  assigned_to?: string;
  created_at: string;
}

export interface Quote {
  id: string;
  lead_id: string;
  customer_id?: string;
  title: string;
  destination: string;
  departure_date: string;
  return_date: string;
  travelers: number;
  total_price: number;
  currency: string;
  status: 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';
  valid_until: string;
  items: QuoteItem[];
  created_at: string;
}

export interface QuoteItem {
  id: string;
  type: 'flight' | 'hotel' | 'transfer' | 'activity' | 'insurance' | 'other';
  description: string;
  price: number;
  quantity: number;
}

export interface TimelineEvent {
  id: string;
  lead_id: string;
  type: 'message' | 'note' | 'quote' | 'task' | 'status_change' | 'call';
  title: string;
  description?: string;
  created_by?: string;
  created_at: string;
  metadata?: Record<string, unknown>;
}

export interface KPIData {
  new_leads_today: number;
  open_leads: number;
  quotes_sent: number;
  waiting_response: number;
  deals_closed_month: number;
  monthly_revenue: number;
  active_trips: number;
  tasks_today: number;
}
