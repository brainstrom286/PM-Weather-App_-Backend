import mongoose from 'mongoose';


const ResolvedLocationSchema = new mongoose.Schema({
    name: String,
    latitude: Number,
    longitude: Number,
    country: String,
    timezone: String,
    source: String,
}, { _id: false });


const DateRangeSchema = new mongoose.Schema({
    start: { type: String, required: true }, // YYYY-MM-DD
    end: { type: String, required: true },
    days: { type: Number, required: true },
}, { _id: false });


const DailySchema = new mongoose.Schema({
    date: String,
    t_max: Number,
    t_min: Number,
    feels_like_max: Number,
    feels_like_min: Number,
    precipitation_sum: Number,
    weather_code: Number,
}, { _id: false });


const RecordSchema = new mongoose.Schema({
    locationQuery: { type: String, required: true },
    unit: { type: String, enum: ['metric', 'imperial'], default: 'metric' },
    resolvedLocation: ResolvedLocationSchema,
    dateRange: DateRangeSchema,
    daily: [DailySchema],
    notes: String,
}, { timestamps: true });


export const Record = mongoose.model('Record', RecordSchema);