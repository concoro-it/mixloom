import { createClient } from 'jsr:@supabase/supabase-js@2';

Deno.serve(async () => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  // Placeholder: deactivate expired, insert new daily challenge, send push notification.
  const { error } = await supabase.from('challenges').update({ is_active: false }).lt('end_date', new Date().toISOString());

  return Response.json({ success: !error, processed_at: new Date().toISOString() });
});
