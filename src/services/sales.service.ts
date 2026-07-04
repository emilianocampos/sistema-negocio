import { createClient } from '@/lib/supabase/client';
import { Sale, SaleWithProduct } from '@/types/models';

export async function getSales(): Promise<SaleWithProduct[]> {
  const supabase = createClient();
  const { data, error } = await supabase
    .from('sales')
    .select('*, product:products(*)')
    .order('created_at', { ascending: false });
    
  if (error) throw error;
  return data as SaleWithProduct[];
}

export async function createSale(sale: Omit<Sale, 'id' | 'created_at' | 'user_id'>) {
  const supabase = createClient();
  
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) throw new Error('User not authenticated');

  const { data, error } = await supabase
    .from('sales')
    .insert([{ ...sale, user_id: user.id }])
    .select()
    .single();

  if (error) throw error;
  return data as Sale;
}
