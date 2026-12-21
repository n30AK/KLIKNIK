import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';

const supabaseUrl = Constants.expoConfig?.extra?.supabaseUrl as string
  || process.env.EXPO_PUBLIC_SUPABASE_URL
  || 'https://ebzuancsoygqisgprojr.supabase.co';

const supabaseAnonKey = Constants.expoConfig?.extra?.supabaseAnonKey as string
  || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY
  || 'sb_publishable_rRSN3MAPyvFZV36xJv-S5g_eCPLhsE6';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Helper untuk check login
export async function checkAuth() {
  const { data: { user } } = await supabase.auth.getUser();
  return user;
}

// Helper untuk sign out
export async function signOut() {
  await supabase.auth.signOut();
}
