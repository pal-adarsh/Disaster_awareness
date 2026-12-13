/**
 * Weather API Client (Open-Meteo, no API key required)
 * Normalizes responses, enforces request timeouts, and caches last reading.
 */
window.DisasterWeather = (function () {
    const CACHE_KEY = 'disasteraware_weather_cache';

    const CITIES = {
        mumbai: { name: 'Mumbai, IN', lat: 19.076, lon: 72.8777 },
        delhi: { name: 'New Delhi, IN', lat: 28.6139, lon: 77.209 },
        bengaluru: { name: 'Bengaluru, IN', lat: 12.9716, lon: 77.5946 },
        london: { name: 'London, UK', lat: 51.5074, lon: -0.1278 },
        newyork: { name: 'New York, US', lat: 40.7128, lon: -74.006 },
    };

    function codeToCondition(code) {
        if (code === 0) return 'Clear Sky';
        if (code <= 3) return 'Partly Cloudy';
        if (code <= 48) return 'Foggy';
        if (code <= 67) return 'Rain';
        if (code <= 77) return 'Snow';
        if (code <= 82) return 'Heavy Showers';
        if (code >= 95) return 'Thunderstorm';
        return 'Moderate';
    }

    async function fetchByCoords(lat, lon, label) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 8000);

        try {
            const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;
            const res = await fetch(url, { signal: controller.signal });
            if (!res.ok) throw new Error(`HTTP ${res.status}`);
            const data = await res.json();
            const c = data?.current;
            if (!c) throw new Error('Invalid weather payload');

            const normalized = {
                location: label,
                temperature: c.temperature_2m,
                windSpeed: c.wind_speed_10m,
                humidity: c.relative_humidity_2m,
                condition: codeToCondition(c.weather_code),
                elevatedRisk: c.wind_speed_10m >= 35 || c.weather_code >= 65 || c.temperature_2m >= 40,
                cached: false,
            };

            try {
                localStorage.setItem(CACHE_KEY, JSON.stringify(normalized));
            } catch {
                // Ignore storage quota errors
            }
            return { ok: true, data: normalized };
        } catch (err) {
            try {
                const raw = localStorage.getItem(CACHE_KEY);
                if (raw) {
                    const cached = JSON.parse(raw);
                    return { ok: true, data: { ...cached, location: `${cached.location} (Cached)`, cached: true } };
                }
            } catch {
                // Ignore corrupt cache
            }
            return { ok: false, error: err?.message || 'Unable to fetch weather' };
        } finally {
            clearTimeout(timer);
        }
    }

    return { CITIES, fetchByCoords };
})();
