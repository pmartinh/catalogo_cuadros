// backend/services/openaiService.js
const { OpenAI } = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

async function generateDescripcion(titulo, autor) {
  const prompt = `Dame una breve descripción de una obra de arte llamada "${titulo}" realizada por ${autor}. Incluye alguna anécdota si es posible`;
  const completion = await openai.chat.completions.create({
    model: 'gpt-4',
    messages: [{ role: 'user', content: prompt }],
    max_tokens: 400
  });

  return completion.choices[0].message.content.trim();
}

module.exports = { generateDescripcion };
