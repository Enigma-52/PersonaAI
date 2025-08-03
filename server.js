import express from 'express';
import cors from 'cors';
import { askGemini } from './geminiClient.js';
import { buildPrompt } from './promptBuilder.js';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/ask', async (req, res) => {
  const question = req.body.question;
  if (!question) return res.status(400).json({ error: 'Question required' });

  const prompt = buildPrompt(question);

  try {
    const answer = await askGemini(prompt);
    res.json({ answer });
  } catch (err) {
    res.status(500).json({ error: 'AI response failed' });
  }
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🧠 PersonaAI backend running on http://localhost:${PORT}`);
});
