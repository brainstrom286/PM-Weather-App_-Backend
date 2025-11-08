import express from 'express';
import { Record } from '../models/Record.js';
import { recordsToMarkdown } from '../services/export_markdown.js';


const router = express.Router();


async function fetchRecords(query) {
    const { ids, search, from, to, limit } = query;
    const criteria = {};
    if (ids) {
        const list = String(ids).split(',').map((s) => s.trim()).filter(Boolean);
        criteria._id = { $in: list };
    }
    if (search) {
        criteria.$or = [
            { locationQuery: { $regex: String(search), $options: 'i' } },
            { 'resolvedLocation.name': { $regex: String(search), $options: 'i' } },
        ];
    }
    if (from || to) {
        criteria.createdAt = {};
        if (from) criteria.createdAt.$gte = new Date(from);
        if (to) criteria.createdAt.$lte = new Date(to);
    }
    const lim = Math.max(Math.min(parseInt(limit, 10) || 100, 1000), 1);
    const rows = await Record.find(criteria).sort({ createdAt: -1 }).limit(lim);
    return rows;
}


router.get('/records', async (req, res, next) => {
    try {
        const records = await fetchRecords(req.query);
        const md = recordsToMarkdown(records);
        const fname = `records_${Date.now()}.md`;
        res.setHeader('Content-Type', 'text/markdown; charset=utf-8');
        res.setHeader('Content-Disposition', `attachment; filename="${fname}"`);
        res.send(md);
    } catch (e) { next(e); }
});


export default router;