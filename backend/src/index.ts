/**
 * DO Jerez Backend API
 * Main server with Claude AI integration and RAG
 */

import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import { ContentLoader } from './content-loader';
import { ClaudeService } from './claude-service';
import { ChatRequest, ChatResponse, Language } from './types';

// Load environment variables
dotenv.config();

// Initialize services
const contentLoader = new ContentLoader();
const claudeService = new ClaudeService();

// Create Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(express.json());

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS?.split(',') || ['http://localhost:8081'];
app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, Postman, etc.)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'), // 15 minutes
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Too many requests from this IP, please try again later.',
  standardHeaders: true,
  legacyHeaders: false,
});

app.use('/api/', limiter);

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({
    status: 'ok',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development'
  });
});

// API info endpoint
app.get('/api', (req: Request, res: Response) => {
  res.json({
    name: 'DO Jerez Backend API',
    version: '1.0.0',
    description: 'Backend API for DO Jerez App with Claude AI integration and RAG',
    endpoints: {
      health: 'GET /health',
      chat: 'POST /api/chat',
      content: 'GET /api/content'
    },
    supportedLanguages: ['es', 'en', 'fr', 'de', 'pt', 'it', 'zh', 'ja']
  });
});

// Content stats endpoint (for debugging)
app.get('/api/content', (req: Request, res: Response) => {
  const index = contentLoader.getIndex();
  
  res.json({
    products: index.products.length,
    producers: index.producers.length,
    glossary: index.glossary.length,
    productCategories: [...new Set(index.products.map(p => p.category))],
    productTypes: [...new Set(index.products.map(p => p.type))]
  });
});

// Chat endpoint - Main RAG + Claude integration
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, language, conversationHistory = [] }: ChatRequest = req.body;

    // Validation
    if (!message || typeof message !== 'string') {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Message is required and must be a string'
      });
    }

    if (!language || !['es', 'en', 'fr', 'de', 'pt', 'it', 'zh', 'ja'].includes(language)) {
      return res.status(400).json({
        error: 'Invalid request',
        message: 'Valid language is required (es, en, fr, de, pt, it, zh, ja)'
      });
    }

    // Step 1: Retrieve relevant content (RAG)
    console.log(`🔍 Searching content for query: "${message}" (${language})`);
    const retrievedContent = contentLoader.searchContent(message, language as Language, 5);
    
    console.log(`📚 Retrieved: ${retrievedContent.products.length} products, ${retrievedContent.producers.length} producers, ${retrievedContent.glossary.length} terms`);

    // Step 2: Generate response with Claude
    console.log('🤖 Generating response with Claude...');
    const response = await claudeService.generateResponse(
      message,
      language as Language,
      conversationHistory,
      retrievedContent
    );

    // Step 3: Build sources list
    const sources: string[] = [];
    
    if (retrievedContent.products.length > 0) {
      sources.push('Fichas de productos DO Jerez');
    }
    if (retrievedContent.producers.length > 0) {
      sources.push('Información de bodegas del Marco de Jerez');
    }
    if (retrievedContent.glossary.length > 0) {
      sources.push('Glosario técnico de vinos de Jerez');
    }

    // Add official source
    if (sources.length > 0) {
      sources.push('Consejo Regulador DO Jerez-Xérès-Sherry');
    }

    const chatResponse: ChatResponse = {
      response,
      sources: sources.length > 0 ? sources : undefined,
      language: language as Language
    };

    res.json(chatResponse);
  } catch (error) {
    console.error('❌ Error in /api/chat:', error);
    
    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error occurred'
    });
  }
});

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

// Error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('❌ Unhandled error:', err);
  
  res.status(500).json({
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'An error occurred'
  });
});

// Initialize and start server
async function startServer() {
  try {
    console.log('🚀 Starting DO Jerez Backend API...');
    console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
    
    // Load content
    await contentLoader.loadAll();
    
    // Test Claude connection
    console.log('🔌 Testing Claude API connection...');
    const claudeOk = await claudeService.testConnection();
    
    if (!claudeOk) {
      console.warn('⚠️  Claude API connection test failed, but server will start anyway');
    } else {
      console.log('✅ Claude API connection successful');
    }
    
    // Start server
    app.listen(PORT, () => {
      console.log(`✅ Server running on http://localhost:${PORT}`);
      console.log(`📡 API available at http://localhost:${PORT}/api`);
      console.log(`💬 Chat endpoint: POST http://localhost:${PORT}/api/chat`);
      console.log('');
      console.log('Press Ctrl+C to stop the server');
    });
  } catch (error) {
    console.error('❌ Failed to start server:', error);
    process.exit(1);
  }
}

// Handle graceful shutdown
process.on('SIGTERM', () => {
  console.log('👋 SIGTERM received, shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('👋 SIGINT received, shutting down gracefully...');
  process.exit(0);
});

// Start the server
startServer();
