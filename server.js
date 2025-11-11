import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import fetch from "node-fetch";

dotenv.config();

const app = express();
app.use(bodyParser.json());
app.use(express.static("public"));

app.post("/chat", async (req, res) => {
  const { message } = req.body;

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateText?key=${process.env.GEMINI_API_KEY}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Você é a Beauty IA 💄, especialista em cosméticos e beleza. Seja simpática e útil.\nUsuário: ${message}`,
          temperature: 0.7,
          maxOutputTokens: 256
        })
      }
    );

    const json = await response.json();

    // pega o texto gerado
    const reply = json.candidates?.[0]?.output || "Desculpe, não entendi 😢";

    res.json({ reply });

  } catch (error) {
    console.error("Erro no servidor:", error);
    res.status(500).json({ reply: "Erro ao gerar resposta 😢" });
  }
});

app.listen(3001, () => console.log("🚀 Servidor rodando em http://localhost:3001"));
