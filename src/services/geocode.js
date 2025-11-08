import axios from 'axios';


function parseLatLon(q) {
    const m = String(q).trim().match(/^\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*$/);
    if (!m) return null;
    const lat = Number(m[1]);
    const lon = Number(m[2]);
    if (Number.isNaN(lat) || Number.isNaN(lon)) return null;
    if (lat < -90 || lat > 90 || lon < -180 || lon > 180) return null;
    return { latitude: lat, longitude: lon };
}


export async function resolveLocation(query) {
    if (!query || !String(query).trim()) {
        const err = new Error('Query parameter "q" is required.');
        err.status = 400; throw err;
    }


    const coords = parseLatLon(query);
    if (coords) {
        return {
            name: `${coords.latitude}, ${coords.longitude}`,
            latitude: coords.latitude,
            longitude: coords.longitude,
            country: undefined,
            timezone: undefined,
            source: 'coordinates'
        };
    }


    const url = 'https://geocoding-api.open-meteo.com/v1/search';
    const { data } = await axios.get(url, { params: { name: query, count: 1, language: 'en', format: 'json' } });


    if (!data || !data.results || data.results.length === 0) {
        const err = new Error(`Location not found for: ${query}`);
        err.status = 404; throw err;
    }


    const r = data.results[0];
    return {
        name: [r.name, r.admin1, r.country].filter(Boolean).join(', '),
        latitude: r.latitude,
        longitude: r.longitude,
        country: r.country,
        timezone: r.timezone,
        source: 'open-meteo-geocoding'
    };
}