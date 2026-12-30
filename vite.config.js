import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { parseTelegramChannelHtml } from './lib/telegramParser.js';

function telegramApiPlugin() {
  const middleware = async (req, res, next) => {
    if (req.url !== '/api/telegram') return next();
    try {
      const upstream = await fetch('https://t.me/s/itisnahom', {
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      if (!upstream.ok) {
        res.statusCode = 502;
        res.end(JSON.stringify({ error: 'Upstream error' }));
        return;
      }
      const html = await upstream.text();
      const data = parseTelegramChannelHtml(html);
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify(data));
    } catch {
      res.statusCode = 500;
      res.setHeader('Content-Type', 'application/json');
      res.end(JSON.stringify({ error: 'Failed to fetch Telegram channel' }));
    }
  };

  return {
    name: 'telegram-channel-api',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig({
  plugins: [react(), telegramApiPlugin()],
});
