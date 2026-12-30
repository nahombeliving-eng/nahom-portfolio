import { useState } from 'react';
import { commonplaceEntries, profile } from '../data/portfolioData';

export default function TheStudySection() {
  const [entryIdx, setEntryIdx] = useState(0);
  const entry = commonplaceEntries[entryIdx];

  return (
    <section id="study" className="section-frame">
      <div className="container">
        <div className="section-kicker">
          <span>
            <span className="roman">IV.</span> The Study
          </span>
          <span>Habits of Thought · Philosophy, Theology &amp; Chess</span>
        </div>

        <div className="works-header reveal">
          <div>
            <h2 className="section-heading">
              Commonplace &amp; <em>64 Squares</em>
            </h2>
          </div>
          <p className="section-lead">
            Outside wards and editors, two quiet disciplines sharpen how I think:
            reading philosophy and historical theology, and playing chess.
          </p>
        </div>

        <div className="study-grid">
          {/* Left: Commonplace Book */}
          <div className="study-panel reveal">
            <div className="panel-header">
              <h3 className="panel-title">Commonplace Book</h3>
              <span className="panel-sub">{entry.tradition}</span>
            </div>

            <div className="folio-tabs" role="tablist" aria-label="Commonplace books">
              {commonplaceEntries.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === entryIdx}
                  className={`folio-tab ${idx === entryIdx ? 'active' : ''}`}
                  onClick={() => setEntryIdx(idx)}
                >
                  {item.tab}
                </button>
              ))}
            </div>

            <h4 className="book-heading">{entry.bookTitle}</h4>
            <p className="book-author">by {entry.author}</p>

            <blockquote className="commonplace-quote">“{entry.quote}”</blockquote>
            <div className="commonplace-cite">{entry.citation}</div>
            <p className="commonplace-gloss">{entry.gloss}</p>

            {entry.externalUrl && (
              <a
                href={entry.externalUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="commonplace-external"
              >
                Read at {entry.externalLabel} ↗
              </a>
            )}

            <div className="commonplace-tags">
              <span>Threads:</span>
              {entry.threads.map((t) => (
                <span key={t} className="work-tag">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: Chess Commonplace (Stats + Challenge) */}
          <div className="study-panel reveal">
            <div className="panel-header">
              <h3 className="panel-title">Chess Commonplace</h3>
              <span className="panel-sub">Chess.com</span>
            </div>

            <div className="chess-stats-card">
              <div className="chess-stats-top">
                <span className="chess-stats-label">Live Chess.com Ratings</span>
                <a
                  href={profile.chessFriendUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="chess-friend-link"
                >
                  Friend me on Chess.com ↗
                </a>
              </div>

              <div className="chess-stats-frame">
                <img
                  src={profile.chessStatsImage}
                  alt="Nahom Ketsela Chess.com ratings: Rapid 1128, Daily 1025, Blitz 806, Bullet 722"
                  loading="lazy"
                />
              </div>
            </div>

            <p className="commonplace-gloss" style={{ marginBottom: '1.25rem' }}>
              President of my high school Chess Club (2024), where we organized some of
              our school’s first tournaments. I still play Rapid and Daily games to
              practice patience, calculation, and seeing the whole board before moving.
            </p>

            <div className="commonplace-tags">
              <span>Time Controls:</span>
              <span className="work-tag">Rapid · 1128</span>
              <span className="work-tag">Daily · 1025</span>
              <span className="work-tag">Blitz · 806</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
