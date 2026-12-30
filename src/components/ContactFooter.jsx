import { useState } from 'react';
import { profile } from '../data/portfolioData';

export default function ContactFooter() {
  const [copiedField, setCopiedField] = useState(null);

  const handleCopy = async (label, value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      setCopiedField(null);
    }
  };

  return (
    <section id="correspondence" className="section-frame">
      <div className="container">
        <div className="section-kicker">
          <span>
            <span className="roman">VI.</span> Correspondence
          </span>
          <span>Addis Ababa · {profile.coordinates}</span>
        </div>

        <div className="correspondence-grid">
          <div className="reveal">
            <h2 className="section-heading">
              Open for thoughtful <em>collaboration</em>
            </h2>
            <p className="section-lead" style={{ marginTop: '1rem' }}>
              Whether it is medical education tooling, health research advocacy, school
              partnerships with Wendiminet, a clean web build, or a game on Chess.com.
            </p>
            <div style={{ marginTop: '1.75rem', display: 'flex', flexWrap: 'wrap', gap: '0.85rem' }}>
              <a href={`mailto:${profile.email}`} className="editorial-link primary">
                <span>Write to {profile.firstName}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={profile.telegramHandleUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="editorial-link"
              >
                <span>Telegram {profile.telegramHandle}</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={profile.chessFriendUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="editorial-link"
              >
                <span>Play on Chess.com</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="contact-rows reveal">
            <div className="contact-row">
              <div>
                <span className="contact-label">Telegram</span>
                <div className="contact-val">
                  <a href={profile.telegramHandleUrl} target="_blank" rel="noreferrer noopener">
                    {profile.telegramHandle}
                  </a>
                </div>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('telegram', profile.telegramHandle)}
              >
                {copiedField === 'telegram' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-row">
              <div>
                <span className="contact-label">Telegram Channel</span>
                <div className="contact-val">
                  <a href={profile.telegramChannel} target="_blank" rel="noreferrer noopener">
                    {profile.telegramChannelName}
                  </a>
                </div>
              </div>
              <a
                href={profile.telegramChannel}
                target="_blank"
                rel="noreferrer noopener"
                className="copy-btn"
              >
                Open ↗
              </a>
            </div>

            <div className="contact-row">
              <div>
                <span className="contact-label">Electronic Mail</span>
                <div className="contact-val">
                  <a href={`mailto:${profile.email}`}>{profile.email}</a>
                </div>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('email', profile.email)}
              >
                {copiedField === 'email' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-row">
              <div>
                <span className="contact-label">Telephone</span>
                <div className="contact-val">
                  <a href={`tel:${profile.phone}`}>{profile.phone}</a>
                </div>
              </div>
              <button
                type="button"
                className="copy-btn"
                onClick={() => handleCopy('phone', profile.phone)}
              >
                {copiedField === 'phone' ? 'Copied' : 'Copy'}
              </button>
            </div>

            <div className="contact-row">
              <div>
                <span className="contact-label">Residence</span>
                <div className="contact-val">{profile.city}, Ethiopia</div>
              </div>
              <span className="contact-label">EAT · UTC+3</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
