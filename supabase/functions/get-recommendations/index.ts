import { createClient } from 'jsr:@supabase/supabase-js@2';

Deno.serve(async (req) => {
  const supabase = createClient(
    Deno.env.get('SUPABASE_URL') ?? '',
    Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
  );

  const body = await req.json();
  const { palate_vector } = body;

  // Replace with cosine similarity query against cocktails.taste_vector and optional filters.
  const { data } = await supabase.from('cocktails').select('*').limit(20);

  return Response.json({
    query_vector: palate_vector,
    recommendations: data ?? [],
  });
});
