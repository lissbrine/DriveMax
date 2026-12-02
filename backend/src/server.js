import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import carsRouter from './routes/cars.js';
import enquiriesRouter from './routes/enquiries.js';

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/cars', carsRouter);
app.use('/api/enquiries', enquiriesRouter);

app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  console.log(`DriveMax API running on http://localhost:${PORT}`);
});
