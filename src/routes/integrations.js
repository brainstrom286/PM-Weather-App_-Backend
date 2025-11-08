import express from 'express';
import { youtubeSearchForLocation, mapLinksForLocation, wikipediaSummaryForLocation } from '../services/integrations.js';


const router = express.Router();



router.get('/youtube', async (req, res, next) => {
    try {
        const { q } = req.query;
        if (!q) { const e = new Error('q is required'); e.status = 400; throw e; }
        const r = await youtubeSearchForLocation(q);
        res.json(r);
    } catch (e) { next(e); }
});


router.get('/maps', async (req, res, next) => {
    try {
        const { q } = req.query;
        if (!q) { const e = new Error('q is required'); e.status = 400; throw e; }
        const r = await mapLinksForLocation(q);
        res.json(r);
    } catch (e) { next(e); }
});



router.get('/wiki', async (req, res, next) => {
    try {
        const { q } = req.query;
        if (!q) { const e = new Error('q is required'); e.status = 400; throw e; }
        const r = await wikipediaSummaryForLocation(q);
        res.json(r);
    } catch (e) { next(e); }
});


export default router;