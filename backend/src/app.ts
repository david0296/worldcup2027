import express from 'express';
import itemRoutes from './routes/teamRoutes';
import matchRoutes from './routes/matchRoutes';
import groupRoutes from './routes/groupRoutes';
import groupStandingRoutes from './routes/groupStandingRoute';
import { errorHandler } from './middlewares/errorHandler';

import cors from "cors";

const app = express();

// Enable CORS before body parsing so preflight requests are handled correctly
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
  credentials: true
}));

// Parse JSON bodies (limit increased for larger payloads)
app.use(express.json({ limit: '10mb' }));

// Parse URL-encoded bodies (forms)
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api/teams', itemRoutes);
app.use('/api/matches', matchRoutes);
app.use('/api/groups', groupRoutes);
app.use('/api/groupStandings', groupStandingRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;