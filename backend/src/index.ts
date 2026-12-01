import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:8443',
  credentials: true,
}));
app.use(express.json());

// Health check endpoint
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'TradieFlow API',
    timestamp: new Date().toISOString(),
  });
});

app.listen(PORT, () => {
  console.log(`TradieFlow Backend running on port ${PORT}`);
});

export default app;
