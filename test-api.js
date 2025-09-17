// Test script for the agentic A/B testing API
import fetch from 'node-fetch';

const API_URL = 'http://localhost:3001/ab-agent';

// Test 1: Generate variants
async function testGenerateVariants() {
  console.log('🧪 Testing variant generation...');
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task: 'generate_variants',
        campaign: {
          name: 'Summer Sale',
          description: '20% off promotion for WhatsApp marketing'
        },
        context: {
          target_audience: 'young adults',
          platform: 'WhatsApp'
        }
      })
    });

    if (response.ok) {
      const data = await response.json();
      console.log('✅ Variant generation response:', data);
    } else {
      console.log('❌ Error:', response.status, await response.text());
    }
  } catch (error) {
    console.log('❌ Connection error:', error.message);
  }
}

// Test 2: A/B testing with reinforcement learning
async function testABTesting() {
  console.log('\n🧪 Testing A/B optimization...');
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        task: 'ab_testing_agentic',
        variants: ['Hey! 20% off today only! 🎉', 'Limited time: Save 20% now! ⏰', 'Flash sale: 20% discount! 💥'],
        metrics: {
          clicks: [120, 150, 90],
          conversions: [12, 18, 8],
          impressions: [1000, 1000, 1000]
        },
        context: {
          campaign_duration: '7 days',
          total_budget: 5000
        }
      })
    });

    if (response.ok) {
      const data = await response.json();
      console.log('✅ A/B testing response:', data);
    } else {
      console.log('❌ Error:', response.status, await response.text());
    }
  } catch (error) {
    console.log('❌ Connection error:', error.message);
  }
}

// Run tests
console.log('🚀 Testing Agentic A/B API...\n');
await testGenerateVariants();
await testABTesting();
console.log('\n✨ Testing complete!');
