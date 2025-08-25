import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { PrismaClient } from '@prisma/client';

dotenv.config();
const prisma = new PrismaClient();
const app = express();

const PORT = process.env.PORT || 4000;
const ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: ORIGIN }));
app.use(express.json());

// Test route
app.get('/api/health', (_req, res) => res.json({ ok: true }));

// List all applications
app.get('/api/applications', async (_req, res) => {
  const apps = await prisma.jobApplication.findMany();
  res.json(apps);
});

// Create a new application
app.post('/api/applications', async (req, res) => {
  const appData = req.body;
  const created = await prisma.jobApplication.create({ data: appData });
  res.status(201).json(created);
});

// Update application
app.put('/api/applications/:id', async (req, res) => {
  const id = Number(req.params.id);
  const updated = await prisma.jobApplication.update({
    where: { id },
    data: req.body,
  });
  res.json(updated);
});

// Delete application
app.delete('/api/applications/:id', async (req, res) => {
  const id = Number(req.params.id);
  await prisma.jobApplication.delete({ where: { id } });
  res.status(204).end();
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
