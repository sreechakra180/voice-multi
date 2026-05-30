import cors from "cors";

const allowedOrigin = process.env.FRONTEND_ORIGIN || "http://localhost:5173";

const corsMiddleware = cors({
  origin: allowedOrigin,
  methods: ["GET","POST","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"]
});

export default corsMiddleware;