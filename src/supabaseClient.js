import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iedzyxkfuowszehwpbqc.supabase.co'; // Reemplaza con tu URL de Supabase
const supabaseAnonKey = 'sb_publishable_xZLOANviXL-oqJa525lCfw_VNuKC74S'; // Reemplaza con tu anon key

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
