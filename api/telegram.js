import { parseTelegramChannelHtml } from '../lib/telegramParser.js';

export default async function handler(req, res) {
  try {
    const upstream = await fetch('https://t.me/s/itisnahom', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });

    if (!upstream.ok) {
      return res.status(502).json({ error: 'Upstream unavailable' });
    }

    const html = await upstream.text();
    const data = parseTelegramChannelHtml(html);

    res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=300');
    return res.status(200).json(data);
  } catch {
    return res.status(500).json({ error: 'Failed to load channel' });
  }
}
