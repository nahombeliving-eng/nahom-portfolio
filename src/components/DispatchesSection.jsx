import { useEffect, useState } from 'react';
import { initialTelegramFeed, profile } from '../data/portfolioData';

function formatPostDate(iso) {
  if (!iso) return '';
  try {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export default function DispatchesSection() {
  const [feed, setFeed] = useState(initialTelegramFeed);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    let active = true;
    fetch('/api/telegram')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && Array.isArray(data.posts) && data.posts.length > 0) {
          setFeed(data);
          setIsLive(true);
        }
      })
      .catch(() => {
        // Retain verified snapshot silently if offline
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section id="dispatches" className="section-frame">
      <div className="container">
        <div className="section-kicker">
          <span>
            <span className="roman">V.</span> Dispatches
          </span>
          <span>
            Telegram Channel · {feed.channelTitle} ({feed.subscribers} subscribers)
          </span>
        </div>

        <div className="works-header reveal">
          <div>
            <h2 className="section-heading">
              Notes from <em>{feed.channelTitle}</em>
            </h2>
          </div>

          <div className="dispatches-actions">
            <a
              href={profile.telegramChannel}
              target="_blank"
              rel="noreferrer noopener"
              className="editorial-link primary"
            >
              <span>Join t.me/itisnahom</span>
              <span aria-hidden="true">↗</span>
            </a>
            <a
              href={profile.telegramHandleUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="editorial-link"
            >
              <span>{profile.telegramHandle}</span>
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="dispatches-grid reveal">
          {feed.posts.slice(0, 3).map((post) => (
            <article className="dispatch-card" key={post.id}>
              <div className="dispatch-meta">
                <span>{formatPostDate(post.date)}</span>
                {post.views && <span>{post.views} views</span>}
              </div>

              <p className="dispatch-body">{post.text}</p>

              <div className="dispatch-footer">
                <span className="dispatch-status">
                  {isLive ? 'Live from Telegram' : 'Channel Archive'}
                </span>
                <a
                  href={post.url}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="work-url"
                >
                  Open post ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
