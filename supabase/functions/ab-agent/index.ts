import { serve } from 'std/server';

// Replace with your actual Groq API endpoint and key
type GroqResponse = {
  allocation?: Record<string, number>;
  newVariants?: string[];
  actions?: string[];
  error?: string;
};

async function callGroqLLM(payload: any): Promise<GroqResponse> {
  const apiKey = Deno.env.get('GROQ_API_KEY');
  // Add model selection for Groq
  const groqPayload = {
    model: 'qwen/qwen3-32b',
    ...payload,
  };
  const response = await fetch('https://api.groq.com/v1/ab-agent', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`,
    },
    body: JSON.stringify(groqPayload),
  });
  if (!response.ok) throw new Error('Groq API error');
  return await response.json();
}

serve(async (req) => {
  if (req.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }
  const body = await req.json();
  const { task, campaign, variants, metrics, context } = body;

  if (task === 'generate_variants') {
    // Generate message variants for a campaign using Groq LLM
    const groqPayload = {
      campaign,
      context,
      task: 'generate_variants',
    };
    try {
      const groqResult = await callGroqLLM(groqPayload);
      return new Response(JSON.stringify({ newVariants: groqResult.newVariants }), {
        headers: { 'Content-Type': 'application/json' },
      });
    } catch (e) {
      return new Response(JSON.stringify({ error: e.message }), { status: 500 });
    }
  }

  // Default: agentic A/B testing
  const groqPayload = {
    variants,
    metrics,
    context,
    task: 'ab_testing_agentic',
  };

  try {
    const groqResult = await callGroqLLM(groqPayload);
    return new Response(JSON.stringify(groqResult), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e) {
    return new Response(JSON.stringify({ error: e.message }), { status: 500 });
  }
});
