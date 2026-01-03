// CORS is handled in server.js, but this file can be used for custom CORS logic if needed
export const corsOptions = {
  origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  credentials: true,
  optionsSuccessStatus: 200
}

