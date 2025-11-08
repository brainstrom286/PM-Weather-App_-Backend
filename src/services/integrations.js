import axios from 'axios';
import { resolveLocation } from './geocode.js';


function youtubeEnabled() {
    return Boolean(process.env.YOUTUBE_API_KEY);
}

export async function youtubeSearchForLocation(q) {
    if (!youtubeEnabled()) {
        const err = new Error('YouTube API key missing. Set YOUTUBE_API_KEY in .env');
        err.status = 501; // Not Implemented
        throw err;
    }
    const loc = await resolveLocation(q);
    const query = loc.name || q;


    const url = 'https://www.googleapis.com/youtube/v3/search';
    const params = {
        key: process.env.YOUTUBE_API_KEY,
        part: 'snippet',
        q: `${query} travel weather`,
        type: 'video',
        maxResults: 5,
        safeSearch: 'moderate'
    };
    const { data } = await axios.get(url, { params });
    const items = (data.items || []).map((v) => ({
        videoId: v.id?.videoId,
        title: v.snippet?.title,
        channelTitle: v.snippet?.channelTitle,
        publishedAt: v.snippet?.publishedAt,
        url: v.id?.videoId ? `https://www.youtube.com/watch?v=${v.id.videoId}` : undefined,
        thumbnail: v.snippet?.thumbnails?.medium?.url || v.snippet?.thumbnails?.default?.url,
    }));
    return { query, location: loc, items };
}
export async function mapLinksForLocation(q) {
    const loc = await resolveLocation(q);
    const { latitude, longitude, name } = loc;
    //both Google Maps and OpenStreetMap links
    const googleMapsUrl = `https://www.google.com/maps?q=${encodeURIComponent(latitude + ',' + longitude)}(${encodeURIComponent(name)})&z=12`;
    const openStreetMapUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=12/${latitude}/${longitude}`;
    return { location: loc, links: { googleMapsUrl, openStreetMapUrl } };
}
export async function wikipediaSummaryForLocation(q) {
    const loc = await resolveLocation(q);
    const searchUrl = 'https://en.wikipedia.org/w/api.php';
    // for the page title
    const searchParams = {
        action: 'query',
        list: 'search',
        srsearch: loc.name,
        srlimit: 1,
        format: 'json',
        origin: '*',
    };
    const { data: sdata } = await axios.get(searchUrl, { params: searchParams });
    const title = sdata?.query?.search?.[0]?.title;
    if (!title) {
        return { location: loc, summary: null };
    }
    //summary via REST API
    const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
    const { data } = await axios.get(summaryUrl);
    return {
        location: loc,
        summary: {
            title: data.title,
            extract: data.extract,
            url: data.content_urls?.desktop?.page,
            thumbnail: data.thumbnail?.source,
        },
    };
}
