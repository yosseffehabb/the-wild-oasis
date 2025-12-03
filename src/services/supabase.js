import { createClient } from "@supabase/supabase-js";
const supabaseUrl = "https://cydignrtlrzjoetmarnx.supabase.co";
const supabaseKey = "sb_publishable_KZJ8svTCJGxph1StXISIWg_3TGSA-Yf";
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
