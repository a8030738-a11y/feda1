import { createClient } from '@supabase/supabase-js';

// Supabase URL & Anon Key configuration
const metaEnv = (import.meta as any).env || {};
const supabaseUrl = metaEnv.VITE_SUPABASE_URL || 'https://cqlpvqffetwylanvxcxn.supabase.co';
const supabaseAnonKey = metaEnv.VITE_SUPABASE_ANON_KEY || 'sb_publishable_gCDN_o5CofT-Hjnl513rHA_l3rQuF1s';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export interface SupabaseLead {
  id?: number | string;
  full_name: string;
  phone: string;
  email?: string;
  course?: string;
  level?: string;
  schedule?: string;
  message?: string;
  status?: string; // 'pending' | 'contacted' | 'enrolled' | 'cancelled'
  created_at?: string;
}

export async function fetchLeads(): Promise<SupabaseLead[]> {
  try {
    const { data, error } = await supabase
      .from('leads')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn('Supabase fetchLeads error:', error.message);
      return [];
    }
    return data || [];
  } catch (err) {
    console.warn('Supabase fetchLeads exception:', err);
    return [];
  }
}

export async function insertLead(lead: Omit<SupabaseLead, 'id' | 'created_at'>) {
  try {
    const { data, error } = await supabase
      .from('leads')
      .insert([
        {
          full_name: lead.full_name,
          phone: lead.phone,
          email: lead.email || '',
          course: lead.course || '',
          level: lead.level || '',
          schedule: lead.schedule || '',
          message: lead.message || '',
          status: lead.status || 'pending'
        }
      ])
      .select();

    if (error) {
      console.warn('Supabase insertLead error:', error.message);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    console.warn('Supabase insertLead exception:', err);
    return { success: false, error: err?.message || 'Unknown error' };
  }
}

export async function updateLeadStatus(id: number | string, status: string) {
  try {
    const { data, error } = await supabase
      .from('leads')
      .update({ status })
      .eq('id', id)
      .select();

    if (error) {
      console.warn('Supabase updateLeadStatus error:', error.message);
      return { success: false, error: error.message };
    }
    return { success: true, data };
  } catch (err: any) {
    console.warn('Supabase updateLeadStatus exception:', err);
    return { success: false, error: err?.message || 'Unknown error' };
  }
}

export async function deleteLeadFromSupabase(id: number | string) {
  try {
    const { error } = await supabase
      .from('leads')
      .delete()
      .eq('id', id);

    if (error) {
      console.warn('Supabase deleteLead error:', error.message);
      return { success: false, error: error.message };
    }
    return { success: true };
  } catch (err: any) {
    console.warn('Supabase deleteLead exception:', err);
    return { success: false, error: err?.message || 'Unknown error' };
  }
}
