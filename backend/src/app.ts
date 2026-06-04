import express from 'express';
import itemRoutes from './routes/teamRoutes';
import matchRoutes from './routes/matchRoutes';
import { errorHandler } from './middlewares/errorHandler';

import cors from "cors";

const app = express();

app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));

// Routes
app.use('/api/teams', itemRoutes);
app.use('/api/matches', matchRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;