import groqClient from "../config/groqConfig.js";

export const getGroqResponse = async (message, model='mixtral-8x7b-32768') => {
  try {
    const apiKey = process.env.GROQ_API_KEY;
    if (!apiKey) throw new Error("Missing GROQ_API_KEY in env");

    const resp = await groqClient.post("/chat/completions", {
      model,
      messages: [{ role: "user", content: message }]
    }, {
      headers: { Authorization: `Bearer ${apiKey}` }
    });

    // Safe access to response
    const reply = resp.data?.choices?.[0]?.message?.content || resp.data?.choices?.[0]?.text || "Sorry, I couldn't generate a response.";
    return reply;
  } catch (err) {
    console.error("Groq API error:", err.response?.data || err.message);
    throw err;
  }
};