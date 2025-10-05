import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';
import 'react-native-get-random-values';
import 'react-native-url-polyfill/auto';

const fromEnvOrExtra = (envKey: string, extraKey: string, fallbackEnvKey?: string): string | undefined => {
  return (
    (process.env as any)[envKey] ||
    (Constants.expoConfig?.extra as any)?.[extraKey] ||
    (fallbackEnvKey ? (process.env as any)[fallbackEnvKey] : undefined)
  );
};

const supabaseUrl = fromEnvOrExtra('EXPO_PUBLIC_SUPABASE_URL', 'supabaseUrl', 'SUPABASE_URL');
const supabaseAnonKey = fromEnvOrExtra('EXPO_PUBLIC_SUPABASE_ANON_KEY', 'supabaseAnonKey', 'SUPABASE_ANON_KEY');

if (!supabaseUrl || !supabaseAnonKey) {
  console.error('Supabase env missing. Set EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY or extra.supabaseUrl/supabaseAnonKey');
  throw new Error('supabaseUrl/supabaseKey is required.');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage as any,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false, // React Native'de URL yok; session deep link ile kurulur
    flowType: 'pkce', // PKCE flow kullan
  },
});


