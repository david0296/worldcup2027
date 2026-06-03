import express from 'express';
import itemRoutes from './routes/teamRoutes';
import matchRoutes from './routes/matchRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json());

// Routes
app.use('/api/teams', itemRoutes);
app.use('/api/matches', matchRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;