import { GoogleGenAI } from '@google/genai';
import multer from 'multer';
import type { VercelRequest, VercelResponse } from '@vercel/node';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (_req: any, file: any, cb: any) => {
    if (file.mimetype.startsWith('image/')) cb(null, true);
    else cb(new Error('Only images are allowed'));
  },
});

function runMiddleware(req: any, res: any, fn: any) {
  return new Promise((resolve, reject) => {
    fn(req, res, (result: any) => {
      if (result instanceof Error) return reject(result);
      return resolve(result);
    });
  });
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await runMiddleware(req, res, upload.single('image'));

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'Gemini API key is not configured.' });
    }

    const file = (req as any).file;
    if (!file) {
      return res.status(400).json({ error: 'No image provided.' });
    }

    const { prompt } = req.body;
    if (!prompt) {
      return res.status(400).json({ error: 'No prompt provided.' });
    }

    const ai = new GoogleGenAI({ apiKey });
    const base64Data = file.buffer.toString('base64');
    const mimeType = file.mimetype;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          { inlineData: { data: base64Data, mimeType } },
          { text: prompt },
        ],
      },
    });

    let rawImageData = null;
    for (const candidate of response.candidates || []) {
      for (const part of candidate.content.parts) {
        if (part.inlineData) {
          rawImageData = { data: part.inlineData.data, mimeType: part.inlineData.mimeType };
          break;
        }
      }
      if (rawImageData) break;
    }

    if (!rawImageData) {
      return res.status(500).json({ error: 'Failed to generate image.' });
    }

    return res.json(rawImageData);
  } catch (error: any) {
    console.error('Generation error:', error);
    return res.status(500).json({ error: error.message || 'Internal server error' });
  }
}

export const config = {
  api: {
    bodyParser: false,
  },
};
