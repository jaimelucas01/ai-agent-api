# AI Agent API

API con agente de IA integrado con OpenAI, construida con Node.js y Express.

## ¿Qué hace?
Recibe mensajes vía webhook y responde usando GPT-4o-mini de OpenAI.

## Stack
- Node.js + Express
- OpenAI API
- Deploy: Railway
- ## Demo
https://ai-agent-api-production-175e.up.railway.app/ping

## Endpoints
- `POST /webhook` — recibe `{ "message": "tu pregunta" }` y devuelve `{ "reply": "respuesta" }`
- `GET /ping` — confirma que el servidor está corriendo

## Cómo probarlo localmente
\`\`\`bash
git clone https://github.com/jaimelucas01/ai-agent-api.git
cd ai-agent-api
npm install
cp .env.example .env  # agregar tu API key de OpenAI
node index.js
\`\`\`
