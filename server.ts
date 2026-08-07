import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Health Check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  // FEDA AI Chatbot API endpoint (Server-side Gemini proxy)
  app.post('/api/chat', async (req, res) => {
    try {
      const { message, lang = 'fr' } = req.body;
      if (!message) {
        return res.status(400).json({ error: 'Message payload required' });
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        // Fallback response if key is not yet set in environment
        return res.json({
          reply: lang === 'ar'
            ? "مرحباً! مركز FEDA للتكوين ببرشيد يسعد بخدمتك. نحن متواجدون في 3ème Étage, Résidence Haj Ahmed, Boulevard Mohamed V. للتسجيل الفوري اتصل بنا على 75 72 98 648 06."
            : "Bonjour ! FEDA Centre de Formation à Berrechid est à votre écoute. Nous proposons des cours d'Allemand, Français, Anglais et Excel. Contactez-nous au 06 48 98 72 75 !"
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const prompt = `System Prompt: You are FEDA AI Assistant, the official Virtual Academic Advisor for "FEDA Centre de Formation" located at 3ème Étage, Appartement N°11, Résidence Haj Ahmed, Angle Rue Yacoub El Mansour & Boulevard Mohamed V, Berrechid 26100, Morocco.
Phone/WhatsApp: +212 648 98 72 75.
Google Rating: 5.0 Stars.
Opening Hours: Monday - Saturday, 08:30 - 22:30.

Core Programs:
1. Foreign Languages (Allemand A1-B2, Français des Affaires, Anglais Business & Kids, Espagnol).
2. IT & Professional Training (Microsoft Office: Excel Avancé, Word, PowerPoint; Compétences Numériques, Soft Skills).
3. Certificates issued: Official Certificate of Completion (Attestation de Formation / Certificat de Fin de Formation).
Note: DO NOT claim unverified exam centers (like TOEFL, IELTS, DELF, Goethe).

User query language: ${lang}
User message: ${message}

Provide a polite, helpful, short and professional answer (max 3 sentences) in the requested language (${lang}). Encourage the student to register or contact us on WhatsApp (+212648987275).`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
      });

      const replyText = response.text || "Merci pour votre question. Contactez-nous directement sur WhatsApp au +212648987275.";
      return res.json({ reply: replyText });

    } catch (error) {
      console.error('Gemini AI Chat Error:', error);
      return res.json({
        reply: "FEDA Centre de Formation Berrechid est ouvert du Lundi au Samedi de 08h30 à 22h30. Contactez-nous par WhatsApp au 06 48 98 72 75 pour toute inscription."
      });
    }
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
