import axios from 'axios';
import { resolveLocation } from './geocode.js';
import { validateRange, normalizeUnit } from './validate.js';


export async function getCurrentWeatherByQuery(q, opts = {}) { /* existing code unchanged */ }


export async function getDailyWeatherRangeByQuery(q, start, end, opts = {}) {
    const unitCfg = normalizeUnit(opts.unit);
    const loc = await resolveLocation(q);
    const { start: s, end: e, days } = validateRange(start, end, { maxDays: 31 });


    const url = 'https://api.open-meteo.com/v1/forecast';
    const params = {
        latitude: loc.latitude,
        longitude: loc.longitude,
        timezone: 'auto',
        temperature_unit: unitCfg.temp,
        wind_speed_unit: unitCfg.wind,
        daily: [
            'temperature_2m_max',
            'temperature_2m_min',
            'apparent_temperature_max',
            'apparent_temperature_min',
            'precipitation_sum',
            'weather_code'
        ].join(','),
        start_date: s,
        end_date: e
    };


    const { data } = await axios.get(url, { params });
    if (!data?.daily?.time) {
        const err = new Error('Daily weather unavailable for this location/range.');
        err.status = 502; throw err;
    }


    const out = data.daily.time.map((t, i) => ({
        date: t,
        t_max: data.daily.temperature_2m_max[i],
        t_min: data.daily.temperature_2m_min[i],
        feels_like_max: data.daily.apparent_temperature_max[i],
        feels_like_min: data.daily.apparent_temperature_min[i],
        precipitation_sum: data.daily.precipitation_sum[i],
        weather_code: data.daily.weather_code[i]
    }));


    return {
        location: loc,
        unit: unitCfg.label,
        range: { start: s, end: e, days },
        daily: out
    };
}