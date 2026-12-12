// Supabase config for BoardMate
const SUPABASE_URL = "https://sfsicedvdftnbxnkcgxu.supabase.co";
const SUPABASE_KEY = "vsb_publishable_zb9ikKZofzLLfF8RBf0Qmw_jioZwOjN";
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
window.supabaseClient = supabaseClient;
