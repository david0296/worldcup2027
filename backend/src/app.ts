import express from 'express';
import itemRoutes from './routes/teamRoutes';
import { errorHandler } from './middlewares/errorHandler';

const app = express();

app.use(express.json());

// Routes
app.use('/api/teams', itemRoutes);

// Global error handler (should be after routes)
app.use(errorHandler);

export default app;