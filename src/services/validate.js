import dayjs from 'dayjs';
import { z } from 'zod';


export const dateSchema = z.string().refine((v) => dayjs(v, 'YYYY-MM-DD', true).isValid(), {
    message: 'Date must be in YYYY-MM-DD format',
});


export function validateRange(start, end, opts = {}) {
    const maxDays = opts.maxDays ?? 31;
    const s = dayjs(start, 'YYYY-MM-DD', true);
    const e = dayjs(end, 'YYYY-MM-DD', true);
    if (!s.isValid() || !e.isValid()) {
        const err = new Error('start and end must be valid dates in YYYY-MM-DD');
        err.status = 400; throw err;
    }
    if (e.isBefore(s)) {
        const err = new Error('end must be the same as or after start');
        err.status = 400; throw err;
    }
    const diff = e.diff(s, 'day') + 1; // inclusive
    if (diff > maxDays) {
        const err = new Error(`Date range too large: max ${maxDays} days`);
        err.status = 400; throw err;
    }
    return { start: s.format('YYYY-MM-DD'), end: e.format('YYYY-MM-DD'), days: diff };
}


export function normalizeUnit(u) {
    return u === 'imperial' ? { temp: 'fahrenheit', wind: 'mph', label: 'imperial' } : { temp: 'celsius', wind: 'kmh', label: 'metric' };
}