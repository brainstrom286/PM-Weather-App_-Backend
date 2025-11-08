import 'dotenv/config';
import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import { resolveLocation } from './services/geocode.js';
import { getCurrentWeatherByQuery, getDailyWeatherRangeByQuery } from './services/weather.js';
import { connectDB } from './utils/db.js';
import integrationsRouter from './routes/integrations.js';
import exportRouter from './routes/export.js';
import recordsRouter from './routes/records.js';


const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));


app.get('/', (req, res) => {
    res.json({ name: 'PM Accelerator – Weather API', status: 'ok' });
});


app.get('/health', (req, res) => {
    res.status(200).json({ up: true, time: new Date().toISOString() });
});


app.get('/api/geocode', async (req, res, next) => {
    try { const { q } = req.query; const loc = await resolveLocation(q); res.json({ query: q, location: loc }); } catch (e) { next(e); }
});


app.get('/api/weather', async (req, res, next) => {
    try { const { q, unit } = req.query; if (!q) { const e = new Error('q is required'); e.status = 400; throw e; } const r = await getCurrentWeatherByQuery(q, { unit }); res.json(r); } catch (e) { next(e); }
});


app.get('/api/weather-range', async (req, res, next) => {
    try {
        const { q, start, end, unit } = req.query;
        if (!q || !start || !end) { const e = new Error('q, start, end are required'); e.status = 400; throw e; }
        const re = /^\d{4}-\d{2}-\d{2}$/;
        if (!re.test(start) || !re.test(end)) { const e = new Error('Dates must be in YYYY-MM-DD'); e.status = 400; throw e; }
        const r = await getDailyWeatherRangeByQuery(q, start, end, { unit });
        res.json(r);
    } catch (e) { next(e); }
});


app.use('/api/records', recordsRouter);
app.use('/api/integrations', integrationsRouter);
app.use('/api/export', exportRouter);

app.use((err, _req, res, _next) => {
    const status = err.status || 500;
    res.status(status).json({ error: { message: err.message || 'Internal Server Error', status } });
});


const port = process.env.PORT || 4000;


connectDB()
    .then(() => app.listen(port, () => console.log(`➡️ Server running at http://localhost:${port}`)))
    .catch((err) => {
        console.error('❌ DB connection failed:', err?.message);
        process.exit(1);
    });