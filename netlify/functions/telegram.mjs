function decodeHtml(str) {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#039;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/\u2014/g, ': ');
}

export function parseTelegramChannelHtml(html) {
  const titleMatch = html.match(
    /<div class="tgme_channel_info_header_title"><span[^>]*>([\s\S]*?)<\/span>/
  );
  const subsMatch = html.match(
    /<div class="tgme_channel_info_counter"><span class="counter_value">([^<]+)<\/span>/
  );

  const blocks = html.split('data-post="itisnahom/');
  const posts = [];

  for (let i = 1; i < blocks.length; i += 1) {
    const block = blocks[i];
    const id = block.split('"', 1)[0];
    if (!/^\d+$/.test(id)) continue;

    // Exclude quoted reply blocks by stripping tgme_widget_message_reply before extracting text
    const footerSplit = block.split('tgme_widget_message_footer')[0] || block;
    const withoutReply = footerSplit.replace(
      /<a[^>]*class="[^"]*tgme_widget_message_reply[^"]*"[\s\S]*?<\/a>/g,
      ''
    );

    const textMatch = withoutReply.match(
      /<div class="tgme_widget_message_text[^"]*"[^>]*>([\s\S]*?)<\/div>/
    );
    const dateMatch = block.match(/datetime="([^"]+)"/);
    const viewsMatch = block.match(/<span class="tgme_widget_message_views">([^<]+)<\/span>/);

    if (!textMatch) continue;
    const textWithBreaks = textMatch[1].replace(/<br\s*\/?>/gi, '\n');
    const cleanText = decodeHtml(textWithBreaks.replace(/<[^>]+>/g, '')).trim();

    if (cleanText.length < 20) continue;

    posts.push({
      id,
      date: dateMatch ? dateMatch[1] : '',
      views: viewsMatch ? viewsMatch[1].trim() : '',
      text: cleanText,
      url: `https://t.me/itisnahom/${id}`,
    });
  }

  return {
    channelTitle: titleMatch ? decodeHtml(titleMatch[1].replace(/<[^>]+>/g, '').trim()) : 'ናሆም drafts',
    subscribers: subsMatch ? subsMatch[1].trim() : '302',
    posts: posts.slice(-4).reverse(),
  };
}

export default async function handler() {
  try {
    const res = await fetch('https://t.me/s/itisnahom', {
      headers: { 'User-Agent': 'Mozilla/5.0' },
    });
    if (!res.ok) {
      return new Response(JSON.stringify({ error: 'Upstream unavailable' }), {
        status: 502,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    const html = await res.text();
    const data = parseTelegramChannelHtml(html);

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=600',
      },
    });
  } catch {
    return new Response(JSON.stringify({ error: 'Failed to load channel' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
}
