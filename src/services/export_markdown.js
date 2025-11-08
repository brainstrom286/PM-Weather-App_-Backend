export function recordsToMarkdown(records) {
    const lines = [];
    lines.push('# Weather Records Export');
    records.forEach((r, idx) => {
        lines.push(`\n## ${idx + 1}. ${r.resolvedLocation?.name || r.locationQuery}`);
        lines.push(`- ID: ${r._id}`);
        lines.push(`- Unit: ${r.unit}`);
        if (r.resolvedLocation) {
            lines.push(`- Coordinates: ${r.resolvedLocation.latitude}, ${r.resolvedLocation.longitude}`);
        }
        lines.push(`- Range: ${r.dateRange?.start} → ${r.dateRange?.end} (${r.dateRange?.days} days)`);
        lines.push(`- Created: ${r.createdAt}`);
        lines.push('\n| Date | t_min | t_max | Precip | Code |');
        lines.push('|---|---:|---:|---:|---:|');
        (r.daily || []).forEach((d) => {
            lines.push(`| ${d.date} | ${d.t_min} | ${d.t_max} | ${d.precipitation_sum} | ${d.weather_code} |`);
        });
    });
    return lines.join('\n');
}