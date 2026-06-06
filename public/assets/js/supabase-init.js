// Supabase init for vanilla JS site
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const SUPABASE_URL = "https://cyjwsozmzxilkkiicedu.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImN5andzb3ptenhpbGtraWljZWR1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkxMDA1MTYsImV4cCI6MjA5NDY3NjUxNn0.2LmVSwwK13V_DkFduSsw_4DCcxozwkd_UnUKrG_-RpE";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);

export const WHATSAPP_NUMBER = "923192993506";
export const STORE_NAME = "TrandPrime";
export const CURRENCY = "Rs";

export function fmt(n) {
  return CURRENCY + " " + Number(n).toLocaleString();
}

export function qs(name) {
  return new URLSearchParams(location.search).get(name);
}

export async function fetchProducts({ publishedOnly = true } = {}) {
  let q = supabase.from("products").select("*").order("created_at", { ascending: false });
  if (publishedOnly) q = q.eq("published", true);
  const { data, error } = await q;
  if (error) { console.error(error); return []; }
  return data || [];
}
