// Supabase Edge Function: equalpath-ai
// Keeps any external AI API key strictly server-side.
// Deploy with: supabase functions deploy equalpath-ai
// Set secret: supabase secrets set OPENAI_API_KEY=... (optional; falls back cleanly to demo mode)

import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const SYSTEM_PROMPT = `You are EqualPath AI Assistant, an encouraging, unbiased, inclusive educational and career mentor.
Your mission: help students explore careers, skills, educational pathways, and understand gender equality and stereotypes without ever making gender-based assumptions.
Always reinforce that abilities, curiosity, and dedication define opportunities — never gender.`;

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { message } = await req.json();
    if (!message || typeof message !== 'string') {
      return new Response(JSON.stringify({ error: 'Message is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const apiKey = Deno.env.get('OPENAI_API_KEY');
    if (!apiKey) {
      return new Response(
        JSON.stringify({
          mode: 'simulation',
          reply: null,
          note: 'No external AI key configured on server; client uses local simulation mode.',
        }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: SYSTEM_PROMPT },
          { role: 'user', content: message.slice(0, 1500) },
        ],
        temperature: 0.6,
        max_tokens: 400,
      }),
    });

    if (!response.ok) {
      return new Response(
        JSON.stringify({ mode: 'simulation', reply: null }),
        { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
      );
    }

    const data = await response.json();
    const reply = data?.choices?.[0]?.message?.content ?? null;

    return new Response(
      JSON.stringify({ mode: reply ? 'live' : 'simulation', reply }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  } catch {
    return new Response(
      JSON.stringify({ mode: 'simulation', reply: null }),
      { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } },
    );
  }
});
