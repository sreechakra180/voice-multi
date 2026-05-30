import axios from "axios";

const groqClient = axios.create({
  baseURL: "https://api.groq.com/openai/v1",
  headers: {
    "Content-Type": "application/json"
  },
  timeout: 20000
});

export default groqClient;