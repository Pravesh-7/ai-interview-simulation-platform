const OpenAI = require("openai");

function getAIClient() {
  if (process.env.GEMINI_API_KEY) {
    return {
      client: new OpenAI({
        baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
        apiKey: process.env.GEMINI_API_KEY,
      }),
      model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",
      provider: "Google Gemini",
    };
  }

  if (process.env.GROQ_API_KEY) {
    return {
      client: new OpenAI({
        baseURL: "https://api.groq.com/openai/v1",
        apiKey: process.env.GROQ_API_KEY,
      }),
      model: "llama-3.3-70b-versatile",
      provider: "Groq",
    };
  }

  if (process.env.OPENAI_API_KEY) {
    return {
      client: new OpenAI({
        apiKey: process.env.OPENAI_API_KEY,
      }),
      model: "gpt-4o-mini",
      provider: "OpenAI",
    };
  }

  // Fallback to HuggingFace
  return {
    client: new OpenAI({
      baseURL: "https://router.huggingface.co/v1",
      apiKey: process.env.HF_TOKEN || "missing_token",
    }),
    model: "deepseek-ai/DeepSeek-V3-0324",
    provider: "HuggingFace",
  };
}

module.exports = { getAIClient };
