import { createClient } from
"https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

const SUPABASE_URL = "https://jrktzjkltolstycbzjss.supabase.co";

const SUPABASE_KEY = "sb_publishable_w16rv95oAUDWP_y7pE060w_RsXwAhhx";

export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
