import 'react-native-url-polyfill/auto';
import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';

const supabaseUrl = 'https://xpuyitivxgprghywwziu.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhwdXlpdGl2eGdwcmdoeXd3eml1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzY3MjAzOTEsImV4cCI6MjA5MjI5NjM5MX0.8oaRSPEUpxHdBgtKNYutDtm8_wM4p-8R8y1qweCqj0c';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});