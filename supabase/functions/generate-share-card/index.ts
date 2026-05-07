Deno.serve(async (req) => {
  const body = await req.json();

  // Placeholder response: integrate @vercel/og rendering and upload to Supabase Storage.
  return Response.json({
    event_type: body.event_type,
    public_url: 'https://example.supabase.co/storage/v1/object/public/share-cards/demo.png',
  });
});
