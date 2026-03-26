import express from 'express';
import OpenAI from 'openai';
import 'dotenv/config';

const app = express();
app.use(express.json());

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

app.post('/webhook', async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ error: 'Falta el campo "message"' });
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'Sos un asistente útil que responde en español.' },
        { role: 'user', content: message }
      ]
    });

    const reply = response.choices[0].message.content;
    res.json({ reply });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/ping', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(3000, () => {
  console.log('✅ Servidor corriendo en http://localhost:3000');
});