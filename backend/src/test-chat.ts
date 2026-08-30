/**
 * Test script for the chat endpoint
 * Run with: npm run test
 */

import dotenv from 'dotenv';

dotenv.config();

const API_URL = process.env.API_URL || 'http://localhost:3000';

interface TestCase {
  name: string;
  message: string;
  language: string;
}

const testCases: TestCase[] = [
  {
    name: 'Pregunta sobre Fino en español',
    message: '¿Qué es un vino Fino y a qué temperatura debo servirlo?',
    language: 'es'
  },
  {
    name: 'Question about pairing in English',
    message: 'What dishes pair well with Oloroso sherry?',
    language: 'en'
  },
  {
    name: 'Pregunta sobre maridaje con jamón',
    message: 'Tengo jamón ibérico de bellota, ¿qué vino de Jerez me recomiendas?',
    language: 'es'
  },
  {
    name: 'Pregunta sobre términos técnicos',
    message: '¿Qué es el sistema de soleras y criaderas?',
    language: 'es'
  },
  {
    name: 'Question about vermouth',
    message: 'Does vermouth from Jerez have a Denomination of Origin?',
    language: 'en'
  }
];

async function testChat(testCase: TestCase): Promise<void> {
  console.log(`\n${'='.repeat(80)}`);
  console.log(`🧪 Test: ${testCase.name}`);
  console.log(`${'='.repeat(80)}`);
  console.log(`📝 Message: ${testCase.message}`);
  console.log(`🌍 Language: ${testCase.language}`);
  console.log('');

  try {
    const startTime = Date.now();
    
    const response = await fetch(`${API_URL}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        message: testCase.message,
        language: testCase.language,
        conversationHistory: []
      })
    });

    const endTime = Date.now();
    const duration = endTime - startTime;

    if (!response.ok) {
      const error = await response.json();
      console.error('❌ Error:', error);
      return;
    }

    const data = await response.json();
    
    console.log('✅ Response received');
    console.log(`⏱️  Duration: ${duration}ms`);
    console.log('');
    console.log('💬 Assistant response:');
    console.log('-'.repeat(80));
    console.log(data.response);
    console.log('-'.repeat(80));
    
    if (data.sources && data.sources.length > 0) {
      console.log('');
      console.log('📚 Sources:');
      data.sources.forEach((source: string, index: number) => {
        console.log(`   ${index + 1}. ${source}`);
      });
    }
  } catch (error) {
    console.error('❌ Test failed:', error);
  }
}

async function runTests(): Promise<void> {
  console.log('🚀 Starting chat endpoint tests...');
  console.log(`📡 API URL: ${API_URL}`);
  
  // Check if server is running
  try {
    const healthResponse = await fetch(`${API_URL}/health`);
    if (!healthResponse.ok) {
      throw new Error('Health check failed');
    }
    console.log('✅ Server is running');
  } catch (error) {
    console.error('❌ Server is not running. Please start the server first with: npm run dev');
    process.exit(1);
  }

  // Run all test cases
  for (const testCase of testCases) {
    await testChat(testCase);
    
    // Wait a bit between tests to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 2000));
  }

  console.log(`\n${'='.repeat(80)}`);
  console.log('✅ All tests completed');
  console.log(`${'='.repeat(80)}\n`);
}

// Run tests
runTests().catch(error => {
  console.error('❌ Test suite failed:', error);
  process.exit(1);
});
