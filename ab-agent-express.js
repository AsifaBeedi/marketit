import 'dotenv/config';
import express from 'express';
import fetch from 'node-fetch';
import cors from 'cors';

const app = express();

// Enable CORS for all origins (in production, specify your frontend URL)
app.use(cors({
  origin: ['http://localhost:8080', 'http://localhost:8081', 'http://localhost:3000'],
  credentials: true
}));

app.use(express.json());

const GROQ_API_KEY = process.env.GROQ_API_KEY;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const GROQ_MODEL = 'meta-llama/llama-4-scout-17b-16e-instruct'; // Updated to your specified model

// Debug API key loading
console.log('GROQ_API_KEY loaded:', GROQ_API_KEY ? 'Yes (length: ' + GROQ_API_KEY.length + ')' : 'No');

// Simple health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'Agentic A/B API is running!' });
});

// POST /ab-agent
app.post('/ab-agent', async (req, res) => {
  const { task, campaign, product, variants, metrics, context } = req.body;
  
  // Debug logging
  console.log('Received request:', { task, campaign, product, context });
  
  let prompt;

  if (task === 'generate_variants') {
    prompt = `Generate 3 WhatsApp marketing message variants for this campaign and product:

Campaign: ${campaign.name} - ${campaign.description}
Target Audience: ${context.target_audience}
Platform: ${context.platform}

Product Details:
- Name: ${product?.name || 'Not specified'}
- Description: ${product?.description || 'Not specified'}
- Price: ${product?.price || 'Not specified'}
- Key Features: ${product?.features || 'Not specified'}
- Benefits: ${product?.benefits || 'Not specified'}
- Special Offer: ${product?.offer || 'Not specified'}

Instructions:
- Create compelling WhatsApp messages that highlight the product's value
- Include the special offer/promotion if provided
- Keep messages under 160 characters for optimal WhatsApp performance
- Use emojis appropriately
- Include a clear call-to-action
- Make each variant unique in tone and approach
- Focus on the product name, benefits, and offer

Return ONLY JSON format: {"variants": ["variant1", "variant2", "variant3"]}`;
  } else {
    prompt = `Analyze A/B test performance and recommend traffic allocation:
Variants: ${JSON.stringify(variants)}
Metrics: ${JSON.stringify(metrics)}
Context: ${JSON.stringify(context)}

Return JSON with recommendations for traffic allocation and next steps.`;
  }

  console.log('Generated prompt:', prompt);

  const groqPayload = {
    model: GROQ_MODEL,
    messages: [
      {
        role: "user",
        content: prompt
      }
    ],
    temperature: 0.7,
    max_tokens: 1000
  };

  try {
    const response = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify(groqPayload),
    });
    if (!response.ok) {
      const error = await response.text();
      return res.status(500).json({ error: `Groq API Error: ${error}` });
    }
    
    const data = await response.json();
    console.log('Groq API response:', JSON.stringify(data, null, 2));
    
    // Extract the generated content
    const generatedContent = data.choices[0]?.message?.content;
    console.log('Generated content:', generatedContent);
    
    if (!generatedContent) {
      return res.status(500).json({ error: 'No content generated from Groq API' });
    }
    
    try {
      // Clean the content by removing markdown code blocks
      let cleanContent = generatedContent.trim();
      if (cleanContent.startsWith('```json')) {
        cleanContent = cleanContent.replace(/^```json\s*/, '').replace(/\s*```$/, '');
      } else if (cleanContent.startsWith('```')) {
        cleanContent = cleanContent.replace(/^```\s*/, '').replace(/\s*```$/, '');
      }
      
      console.log('Cleaned content for parsing:', cleanContent);
      
      // Parse the JSON response from the LLM
      const parsedVariants = JSON.parse(cleanContent);
      res.json(parsedVariants);
    } catch (parseError) {
      console.log('JSON parse error:', parseError.message);
      // If JSON parsing fails, return the raw content
      res.json({ 
        variants: [generatedContent], 
        note: 'Content was not in expected JSON format',
        raw_content: generatedContent 
      });
    }
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Agentic A/B API running on port ${PORT}`);
});
