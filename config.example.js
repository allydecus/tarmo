/* Replace both values with your own from Supabase → Project Settings → API Keys.
   Use the Project URL and the publishable key (sb_publishable_…), or the legacy anon key.
   This key is designed to be public; row-level security protects your data.
   Never put the secret or service_role key here. */
window.PASSO_CONFIG = {
  supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
  supabaseAnonKey: 'YOUR-PUBLISHABLE-KEY',
  /* Your free CARTO basemaps key (carto.com/basemaps/apikey). It shows the map under your runs.
     Restrict it to passo-mu.vercel.app in the CARTO dashboard. Without it, routes show on a plain background. */
  mapKey: ''
};
