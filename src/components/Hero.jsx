import { profile } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="top" className="hero-section">
      <div className="container">
        <div className="hero-top-rule">
          <span>Portfolio &amp; Commonplace</span>
          <span className="coords">
            {profile.coordinates} · {profile.city}
          </span>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title">
              {profile.firstName} {profile.lastName}
              <span className="hero-aka">aka ketse</span>
            </h1>

            <p className="hero-statement">{profile.lead}</p>

            <div className="hero-actions">
              <a href="#works" className="editorial-link primary">
                <span>Selected Works</span>
                <span aria-hidden="true">↓</span>
              </a>
              <a href="#study" className="editorial-link">
                <span>Enter The Study</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>

            <div className="hero-dossier">
              {profile.dossier.map((item) => (
                <div className="dossier-cell" key={item.label}>
                  <span className="dossier-label">{item.label}</span>
                  <div className="dossier-value">{item.value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="portrait-column">
            <figure className="portrait-plate">
              <div className="portrait-mat">
                <img
                  src={profile.portrait}
                  alt="Portrait of Nahom Ketsela"
                  width="800"
                  height="1000"
                  loading="eager"
                />
              </div>
              <figcaption className="portrait-caption">
                <span className="plate-no">Plate 01</span>
                <span>SPHMMC · Addis Ababa</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
