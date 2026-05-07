import { createClient } from 'jsr:@supabase/supabase-js@2';

Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  // Placeholder: query active profiles and update streak/freezes based on 7-day window.
  const { count } = await supabase.from('profiles').select('*', { count: 'exact', head: true });

  return Response.json({ checked_users: count ?? 0, processed_at: new Date().toISOString() });
});
