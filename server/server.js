import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { seedDatabaseIfEmpty } from './controllers/apiController.js';
import apiRoutes from './routes/apiRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.use('/api', apiRoutes);

const startServer = async () => {
  await connectDB();
  await seedDatabaseIfEmpty();
  app.listen(PORT, () => {
    console.log(`Rikder Plumbing Server running on http://localhost:${PORT}`);
  });
};

startServer();
