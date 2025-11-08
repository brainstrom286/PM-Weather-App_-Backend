import express from 'express';
import { getDailyWeatherRangeByQuery } from '../services/weather.js';
import { validateRange } from '../services/validate.js';
import { Record } from '../models/Record.js';


const router = express.Router();



router.post('/', async (req, res, next) => {
    try {
        const { q, start, end, unit, notes } = req.body || {};
        if (!q || !start || !end) {
            const e = new Error('q, start, end are required'); e.status = 400; throw e;
        }

        const re = /^\d{4}-\d{2}-\d{2}$/;
        if (!re.test(start) || !re.test(end)) {
            const e = new Error('Dates must be in YYYY-MM-DD'); e.status = 400; throw e;
        }



        const range = validateRange(start, end, { maxDays: 31 });
        const result = await getDailyWeatherRangeByQuery(q, range.start, range.end, { unit });



        const doc = await Record.create({
            locationQuery: q,
            unit: result.unit,
            resolvedLocation: result.location,
            dateRange: result.range,
            daily: result.daily,
            notes: notes || undefined,
        });


        res.status(201).json({
            message: 'record created',
            record: doc,
        });
    } catch (e) { next(e); }
});

router.get('/', async (req, res, next) => {
    try {
        const { search, from, to } = req.query;
        let { page = 1, limit = 10 } = req.query;
        page = Math.max(parseInt(page, 10) || 1, 1);
        limit = Math.max(Math.min(parseInt(limit, 10) || 10, 100), 1);


        const criteria = {};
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


        const [items, total] = await Promise.all([
            Record.find(criteria)
                .sort({ createdAt: -1 })
                .skip((page - 1) * limit)
                .limit(limit),
            Record.countDocuments(criteria),
        ]);


        res.json({ page, limit, total, pages: Math.ceil(total / limit), items });
    } catch (e) { next(e); }
});


router.get('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const doc = await Record.findById(id);
        if (!doc) { const err = new Error('Record not found'); err.status = 404; throw err; }
        res.json(doc);
    } catch (e) { next(e); }
});


router.patch('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const { q, start, end, unit, notes } = req.body || {};


        const doc = await Record.findById(id);
        if (!doc) { const err = new Error('Record not found'); err.status = 404; throw err; }


        const wantsRefetch = Boolean(q || start || end || unit);


        if (wantsRefetch) {
            const s = start || doc.dateRange.start;
            const e = end || doc.dateRange.end;
            const query = q || doc.locationQuery;
            const re = /^\d{4}-\d{2}-\d{2}$/;
            if (!re.test(s) || !re.test(e)) { const e2 = new Error('Dates must be in YYYY-MM-DD'); e2.status = 400; throw e2; }


            const refreshed = await getDailyWeatherRangeByQuery(query, s, e, { unit: unit || doc.unit });


            doc.locationQuery = query;
            doc.unit = refreshed.unit;
            doc.resolvedLocation = refreshed.location;
            doc.dateRange = refreshed.range;
            doc.daily = refreshed.daily;
        }


        if (typeof notes === 'string') {
            doc.notes = notes;
        }


        await doc.save();
        res.json({ message: 'record updated', record: doc });
    } catch (e) { next(e); }
});

router.delete('/:id', async (req, res, next) => {
    try {
        const { id } = req.params;
        const doc = await Record.findByIdAndDelete(id);
        if (!doc) { const err = new Error('Record not found'); err.status = 404; throw err; }
        res.json({ message: 'record deleted', id });
    } catch (e) { next(e); }
});

export default router;