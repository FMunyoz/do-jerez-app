import Anthropic from '@anthropic-ai/sdk';
import dotenv from 'dotenv';

dotenv.config();

const apiKey = process.env.ANTHROPIC_API_KEY;

console.log('🔍 Testing Anthropic API...\n');
console.log(`API Key: ${apiKey?.substring(0, 30)}...`);
console.log(`API Key length: ${apiKey?.length}`);
console.log('');

const client = new Anthropic({
  apiKey: apiKey,
});

async function testAPI() {
  try {
    // Intentar con el modelo más básico
    const response = await client.messages.create({
      model: 'claude-3-haiku-20240307',
      max_tokens: 50,
      messages: [
        {
          role: 'user',
          content: 'Say hello in Spanish'
        }
      ]
    });
    
    console.log('✅ API call successful!');
    console.log('Response:', JSON.stringify(response, null, 2));
  } catch (error: any) {
    console.log('❌ API call failed');
    console.log('Error type:', error.constructor.name);
    console.log('Status:', error.status);
    console.log('Message:', error.message);
    console.log('');
    console.log('Full error:', JSON.stringify(error, null, 2));
  }
}

testAPI();
