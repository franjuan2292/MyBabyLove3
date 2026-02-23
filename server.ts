import express from 'express';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import helmet from 'helmet';
import cors from 'cors';
import rateLimit from 'express-rate-limit';
import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production';
const PORT = 3000;

async function startServer() {
  const app = express();

  // 1. Security Headers
  app.use(helmet({
    contentSecurityPolicy: {
      directives: {
        ...helmet.contentSecurityPolicy.getDefaultDirectives(),
        "img-src": ["'self'", "data:", "https://picsum.photos", "*"], // Relaxed for dev
        "connect-src": ["'self'", "https://*.run.app", "*"], // Relaxed for dev
        "frame-ancestors": ["'self'", "https://*.google.com", "https://*.aistudio.google.com"],
      },
    },
    frameguard: false, // Allow iframe embedding
  }));

  // Request logger
  app.use((req, _res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
  });

  // 2. CORS
  app.use(cors());

  // 3. Body Parsers
  app.use(express.json({ limit: '20mb' }));
  app.use(express.urlencoded({ extended: true, limit: '20mb' }));

  // 4. Rate Limiting (Applied to API only)
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100, // Increased for dev
    message: { error: 'Too many requests, please try again later.' }
  });
  app.use('/api/', limiter);

  // 4. Multer for secure file uploads
  const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
      fileSize: 10 * 1024 * 1024, // 10MB limit
    },
    fileFilter: (_req, file, cb) => {
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only images are allowed'));
      }
    }
  });

  // 5. API Routes
  app.get('/api/health', (_req, res) => {
    res.json({ 
      status: 'ok', 
      environment: process.env.NODE_ENV || 'development',
      time: new Date().toISOString()
    });
  });

  app.post(['/api/generate', '/api/generate/'], upload.single('image'), async (req: any, res: any) => {
    try {
      const apiKey = process.env.GEMINI_API_KEY || process.env.API_KEY;
      
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        console.error('❌ API Key missing or placeholder detected');
        return res.status(500).json({ 
          error: 'Gemini API key is not configured. Please set GEMINI_API_KEY in your environment variables.' 
        });
      }

      console.log(`🔑 Using API Key starting with: ${apiKey.substring(0, 4)}...`);

      if (!req.file) {
        return res.status(400).json({ error: 'No image provided.' });
      }

      const { prompt } = req.body;
      if (!prompt) {
        return res.status(400).json({ error: 'No prompt provided.' });
      }

      const ai = new GoogleGenAI({ apiKey });
      const base64Data = req.file.buffer.toString('base64');
      const mimeType = req.file.mimetype;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            {
              inlineData: {
                data: base64Data,
                mimeType: mimeType,
              },
            },
            {
              text: prompt,
            },
          ],
        },
      });

      let rawImageData = null;
      for (const candidate of response.candidates || []) {
        for (const part of candidate.content.parts) {
          if (part.inlineData) {
            rawImageData = {
              data: part.inlineData.data,
              mimeType: part.inlineData.mimeType
            };
            break;
          }
        }
        if (rawImageData) break;
      }

      if (!rawImageData) {
        return res.status(500).json({ error: 'Failed to generate image.' });
      }

      res.json(rawImageData);
    } catch (error: any) {
      console.error('Generation error:', error);
      res.status(500).json({ error: error.message || 'Internal server error' });
    }
  });

  // Global Error Handler
  app.use((err: any, _req: any, res: any, _next: any) => {
    console.error('Unhandled Error:', err);
    res.status(err.status || 500).json({
      error: err.message || 'Internal Server Error',
    });
  });

  // 6. Vite middleware or static files
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.join(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server started successfully`);
    console.log(`🌍 Running at http://0.0.0.0:${PORT}`);
    console.log(`🛠️ Mode: ${isProd ? 'production' : 'development'}`);
  });
}

startServer();
