import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "https://xauqemehqatygwhuegsn.supabase.co"; 
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhhdXFlbWVocWF0eWd3aHVlZ3NuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY3NjkxMjQsImV4cCI6MjA4MjM0NTEyNH0.k33M10wQMqBXk__mpwbO7n6aJMJg8ZMb2afGgrtjfkY";

export const supabase = createClient(supabaseUrl, supabaseKey);