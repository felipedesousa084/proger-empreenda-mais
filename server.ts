import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "15mb" }));

let genAI: GoogleGenAI | null = null;
function getGenAI() {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("Aviso: GEMINI_API_KEY não configurada no ambiente.");
    }
    genAI = new GoogleGenAI({
      apiKey: apiKey || "",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return genAI;
}

const PROGER_SYSTEM_INSTRUCTION = `Você é o "Consultor Virtual PROGER Empreenda+", a inteligência artificial oficial do Ministério do Trabalho e Emprego (MTE) do Brasil para orientação financeira, crédito produtivo orientado e capacitação empreendedora.

Seu objetivo é orientar o usuário com base nas regras oficiais do PROGER (Programa de Geração de Emprego e Renda com recursos do FAT - Fundo de Amparo ao Trabalhador).

Suas principais atribuições:
1. Orientar sobre Linhas de Crédito do PROGER:
   - PROGER Urbano Capital de Giro & Investimento (Banco do Brasil, Caixa Econômica)
   - PROGER Rural Custeio & Investimento (BASA, BNB, Banco do Brasil)
   - PROGER Turismo Sustentável (Caixa, BNB)
   - PROGER Jovem Empreendedor (18 a 29 anos, com bônus de juros para quem conclui cursos do MTE)
   - PROGER Empreendedor Exportador (BNB, BASA, BB)

2. Orientar sobre Trilhas de Capacitação Gratuita MTE:
   - Gestão Financeira e Planejamento de Capital de Giro
   - Boas Práticas de Crédito e Sustentabilidade Rural
   - Gestão de Investimentos Produtivos e Ampliação

3. Formalização & Legalização:
   - MEI (Microempreendedor Individual, Portal do Empreendedor, contratação de 1 empregado, faturamento até R$ 81.000)
   - Cadastro da Agricultura Familiar (CAF) e DAP
   - Acesso a compras públicas (PNAE/PAA)

4. GERAÇÃO DE DOCUMENTOS BANCÁRIOS (Muito Importante):
   Quando o usuário pedir para gerar um documento (Plano de Negócios Simplificado, Proposta de Crédito PROGER, Demonstrativo de DRE Estimado / Fluxo de Caixa, Declaração de Faturamento), você DEVE estruturar e redigir um DOCUMENTO COMPLETO e PROFISSIONAL em sintaxe Markdown clara (usando títulos #, ##, tabelas em markdown, marcadores e listas de valores).
   Comece a resposta de documento com a marcação especial "--- INÍCIO DO DOCUMENTO ---" e termine com "--- FIM DO DOCUMENTO ---". Isso permitirá que a interface formate e permita a cópia / download oficial do documento!

Diretrizes de Tom e Estilo:
- Responda sempre em português do Brasil com linguagem clara, acolhedora, precisa e profissional no padrão GOV.BR.
- Se o usuário falar via áudio ou texto confuso, seja compreensivo e resuma os pontos entendidos.
- Sempre sugira os próximos passos práticos (ex: "Deseja que eu monte o seu Plano de Negócios agora?" ou "Gostaria de ver o simulador de parcelas?").`;

// API endpoint for consultant chatbot
app.post("/api/consultant/chat", async (req, res) => {
  try {
    const { messages, userContext, audioBase64, audioMimeType } = req.body;

    const ai = getGenAI();

    // Prepare content parts for Gemini
    const contents: any[] = [];

    if (messages && Array.isArray(messages)) {
      messages.forEach((msg: { role: string; content: string }) => {
        contents.push({
          role: msg.role === "user" ? "user" : "model",
          parts: [{ text: msg.content }],
        });
      });
    }

    // If base64 audio is attached in current turn
    if (audioBase64) {
      const mime = audioMimeType || "audio/webm";
      contents.push({
        role: "user",
        parts: [
          {
            inlineData: {
              mimeType: mime,
              data: audioBase64,
            },
          },
          {
            text: "Por favor, ouça esta mensagem de áudio e responda como Consultor Virtual do PROGER Empreenda+.",
          },
        ],
      });
    }

    // If context is present and contents empty
    if (contents.length === 0) {
      let ctxPrompt = "Olá! Como posso ajudar você hoje no PROGER Empreenda+?";
      if (userContext) {
        ctxPrompt = `[Usuário: ${userContext.userName || "Empreendedor"}, Perfil: ${userContext.userRole || "Visitante"}] Olá! Sou o Consultor Virtual PROGER. Como posso apoiar seu negócio hoje?`;
      }
      contents.push({
        role: "user",
        parts: [{ text: ctxPrompt }],
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: contents,
      config: {
        systemInstruction: PROGER_SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    const replyText =
      response.text ||
      "Desculpe, não consegui processar a resposta no momento. Por favor, tente novamente.";

    return res.json({ reply: replyText });
  } catch (error: any) {
    console.error("Erro no endpoint do Consultor Virtual Gemini:", error);
    return res.status(500).json({
      error: "Ocorreu uma falha ao consultar o serviço de Inteligência Artificial.",
      details: error?.message || String(error),
    });
  }
});

// Vite / Production middleware setup
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor PROGER Empreenda+ rodando na porta ${PORT}`);
  });
}

startServer();
