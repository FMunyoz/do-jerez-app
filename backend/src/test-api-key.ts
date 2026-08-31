import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

dotenv.config();

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

async function testModels() {
  const modelsToTest = [
    'claude-3-5-sonnet-20241022',
    'claude-3-5-sonnet-latest',
    'claude-sonnet-4-20250514',
    'claude-3-opus-20240229',
    'claude-3-sonnet-20240229',
    'claude-3-haiku-20240307',
  ];

  console.log('🔍 Testing API key with different models...\n');
  console.log(`API Key: ${process.env.ANTHROPIC_API_KEY?.substring(0, 20)}...`);
  console.log('');

  for (const model of modelsToTest) {
    try {
      console.log(`Testing ${model}...`);
      const message = await client.messages.create({
        model: model,
        max_tokens: 10,
        messages: [{ role: 'user', content: 'Hi' }],
      });
      console.log(`✅ ${model} - WORKS!`);
      console.log(`   Response: ${message.content[0].type === 'text' ? message.content[0].text : 'N/A'}`);
      console.log('');
      break; // Si uno funciona, ya está
    } catch (error: any) {
      if (error.status === 404) {
        console.log(`❌ ${model} - Model not found (404)`);
      } else if (error.status === 401) {
        console.log(`❌ ${model} - Authentication failed (401)`);
        console.log(`   This means the API key is invalid or expired.`);
        break;
      } else if (error.status === 403) {
        console.log(`❌ ${model} - Permission denied (403)`);
        console.log(`   This model is not available with your API key.`);
      } else {
        console.log(`❌ ${model} - Error: ${error.message}`);
      }
    }
  }
}

testModels().catch(console.error);
