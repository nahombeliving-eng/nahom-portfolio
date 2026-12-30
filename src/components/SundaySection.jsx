import { profile } from '../data/portfolioData';

export default function SundaySection() {
  return (
    <section id="gotochurch" className="section-frame sunday-section">
      <div className="container">
        <div className="section-kicker">
          <span>
            <span className="roman">VII.</span> #gotochurch
          </span>
          <span>Ethiopian Evangelical Lutheran Church · {profile.city}</span>
        </div>

        <div className="sunday-box reveal">
          <div className="sunday-copy">
            <p className="hero-eyebrow" style={{ marginBottom: '0.65rem' }}>
              Ethiopian Evangelical Lutheran Church
            </p>
            <h2 className="section-heading">
              Let’s go to church <em>this Sunday</em>
            </h2>
            <p className="section-lead" style={{ marginTop: '1rem', marginBottom: '1.5rem' }}>
              If you are in Addis Ababa and want to join me for liturgy this Sunday,
              tap below. It opens your messages prefilled with my number and a note
              ready to send.
            </p>

            <div className="sunday-card">
              <div className="sunday-preview">
                <span className="sunday-preview-label">Prefilled Invite</span>
                <div className="sunday-preview-to">
                  {profile.phone} · {profile.telegramHandle} · {profile.email}
                </div>
                <p className="sunday-preview-msg">
                  “Church this Sunday? I'm in!”
                </p>
              </div>

              <div className="sunday-actions">
                <a href={profile.churchSmsUrl} className="editorial-link primary">
                  <span>Text {profile.phone}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a
                  href={profile.churchTelegramUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="editorial-link"
                >
                  <span>Telegram {profile.telegramHandle}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <a href={profile.churchEmailUrl} className="editorial-link">
                  <span>Email {profile.email}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          <div className="church-diptych">
            <figure className="church-plate">
              <div className="church-mat tall">
                <img
                  src={profile.churchImages.exterior}
                  alt="Exterior of the Ethiopian Evangelical Lutheran Church with red cross and stone facade"
                  loading="lazy"
                />
              </div>
              <figcaption className="portrait-caption">
                <span className="plate-no">Exterior</span>
                <span>Addis Ababa</span>
              </figcaption>
            </figure>

            <figure className="church-plate">
              <div className="church-mat square">
                <img
                  src={profile.churchImages.sanctuary}
                  alt="Sanctuary and altar of the Ethiopian Evangelical Lutheran Church"
                  loading="lazy"
                />
              </div>
              <figcaption className="portrait-caption">
                <span className="plate-no">Sanctuary</span>
                <span>Sunday Liturgy</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
