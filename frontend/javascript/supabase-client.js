
const SUPABASE_URL = "https://vyylccgtwnqyqkdtfnyt.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_pwErC8ml7JI_AekYNYrEUg_z3oPVHVg";

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

console.log("Supabase client initialized");
