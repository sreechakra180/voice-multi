import express from "express";
import { getGroqResponse } from "../services/groqService.js";
import { synthesizeSpeech } from "../services/ttsService.js";

const router = express.Router();

router.post("/text", async (req, res) => {
  try {
    const { message, model } = req.body;
    if (!message) return res.status(400).json({ error: "Message required" });
    const modelName = model || 'mixtral-8x7b-32768';
    const aiText = await getGroqResponse(message, modelName);
    // For frontend convenience we return fields expected by the existing frontend code
    const speech = null; // placeholder; client will use browser TTS
    res.json({ response: aiText, speech });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

export default router;