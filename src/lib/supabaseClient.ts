import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://oslawissfgzqkxaqmvli.supabase.co";
const supabaseAnonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zbGF3aXNzZmd6cWt4YXFtdmxpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTM5NDY2MDEsImV4cCI6MjEwOTUyMjYwMX0.OCtFO8QlPIm6NzgAKKZ2yRRP_8FvS5yEIvqsSPzNDow";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

