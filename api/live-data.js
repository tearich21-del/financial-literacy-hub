export default async function handler(req, res) {
  try {
    // 1. Live CAD to USD exchange rate (Free, no key required)
    const fxRes = await fetch('https://api.frankfurter.app/latest?from=CAD&to=USD');
    const fxData = await fxRes.json();
    const cadToUsd = fxData.rates?.USD || 0.72;

    // 2. Live 30-Year Mortgage Rate from FRED (Uses your hidden Vercel key)
    let mortgageRate = null;
    const fredKey = process.env.FRED_API_KEY;

    if (fredKey) {
      const fredRes = await fetch(
        `https://api.stlouisfed.org/fred/series/observations?series_id=MORTGAGE30US&api_key=${fredKey}&file_type=json&sort_order=desc&limit=1`
      );
      const fredData = await fredRes.json();
      const val = fredData.observations?.[0]?.value;
      if (val && val !== '.') {
        mortgageRate = parseFloat(val);
      }
    }

    res.status(200).json({
      cadToUsd,
      mortgageRate,
      updatedAt: new Date().toLocaleDateString()
    });
  } catch (error) {
    res.status(500).json({ error: 'Could not load live data, using defaults.' });
  }
}
