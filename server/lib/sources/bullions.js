// Gold (24K) and silver (999) prices per gram in rupees, read from bullions.co.in, kept 15 minutes
const METALS_CACHE_TTL = 15 * 60 * 1000;
let _metalsCache = { data: null, timestamp: null };

// Per-gram price for one metal. Tries the page layouts bullions.co.in has used, newest first.
const UNIT_GRAMS = { gram: 1, grams: 1, kilogram: 1000, kilograms: 1000, kg: 1000 };
const METAL_PATTERNS = {
    gold: {
        // 2026 layout: aria-label="Gold 24 Karat rate card: 126,420 rupees per 10 grams, …"
        card: /Gold\s+24\s+Karat\s+rate\s+card:\s*([\d,]+(?:\.\d+)?)\s+rupees\s+per\s+(\d+\s+)?(grams?|kilograms?|kg)\b/i,
        // older layout: <td …>Gold 24 Karat <small>(Rs …)</small></td> <td …>15,681</td> (per gram)
        table: /Gold\s+24\s+Karat[\s\S]*?<\/td>\s*<td[^>]*>([\d,]+)/i,
        // older ticker: "GOLD 156,810.00 … / 10gm"
        ticker: /GOLD\s+([\d,]+(?:\.\d+)?)\s/,
        tickerGrams: 10,
    },
    silver: {
        card: /Silver\s+999\s+rate\s+card:\s*([\d,]+(?:\.\d+)?)\s+rupees\s+per\s+(\d+\s+)?(grams?|kilograms?|kg)\b/i,
        table: /Silver\s+999\s+Fine[\s\S]*?<\/td>\s*<td[^>]*>([\d,]+)/i,
        // older ticker: "SILVER 267,790.00 … / 1kg"
        ticker: /SILVER\s+([\d,]+(?:\.\d+)?)\s/,
        tickerGrams: 1000,
    },
};
const toNumber = text => parseFloat(text.replace(/,/g, ''));

function parsePerGram(html, metal) {
    const p = METAL_PATTERNS[metal];
    const card = html.match(p.card);
    if (card) return toNumber(card[1]) / ((card[2] ? parseInt(card[2], 10) : 1) * UNIT_GRAMS[card[3].toLowerCase()]);
    const table = html.match(p.table);
    if (table) return toNumber(table[1]);
    const ticker = html.match(p.ticker);
    if (ticker) return toNumber(ticker[1]) / p.tickerGrams;
    throw new Error(`Could not parse ${metal} price from bullions.co.in`);
}

async function fetchMetalSpotPricesINR() {
    const now = Date.now();
    if (_metalsCache.data && _metalsCache.timestamp && now - _metalsCache.timestamp < METALS_CACHE_TTL) {
        return _metalsCache.data;
    }

    const res = await fetch('https://bullions.co.in/', {
        headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; portfolio-tracker/1.0)',
            'Accept': 'text/html',
        },
    });
    if (!res.ok) throw new Error(`bullions.co.in HTTP ${res.status}`);
    const html = await res.text();

    const goldPerGram = parsePerGram(html, 'gold');
    const silverPerGram = parsePerGram(html, 'silver');
    if (!goldPerGram || goldPerGram <= 0) throw new Error('Invalid gold price from bullions.co.in');
    if (!silverPerGram || silverPerGram <= 0) throw new Error('Invalid silver price from bullions.co.in');

    const result = {
        gold: { pricePerGram: goldPerGram },
        silver: { pricePerGram: silverPerGram },
        fetchedAt: new Date().toISOString(),
        source: 'bullions.co.in',
    };
    _metalsCache = { data: result, timestamp: now };
    return result;
}

module.exports = { fetchMetalSpotPricesINR };
