import { education, rolesAndWork, tools } from '../data/portfolioData';

export default function ExperienceSection() {
  return (
    <section id="ledger" className="section-frame">
      <div className="container">
        <div className="section-kicker">
          <span>
            <span className="roman">III.</span> Curriculum &amp; Stewardship
          </span>
          <span>Medical Formation, Leadership &amp; Engineering</span>
        </div>

        <div className="ledger-grid">
          <aside className="ledger-sidebar reveal">
            <div>
              <h2 className="section-heading">
                Formation &amp; <em>Service</em>
              </h2>
              <p className="section-lead" style={{ marginTop: '1rem' }}>
                From organizing my high school’s first chess tournaments to building tools
                for St. Paul’s and teaching GBV prevention in schools.
              </p>
            </div>

            {education.map((edu) => (
              <div className="edu-block" key={edu.institution}>
                <span className="edu-period">{edu.period}</span>
                <h3 className="edu-degree">{edu.degree}</h3>
                <p className="edu-school">{edu.institution}</p>
                <p className="anatomy-text" style={{ marginTop: '0.4rem' }}>
                  {edu.note}
                </p>
              </div>
            ))}

            <div className="tools-folio">
              <p className="tools-title">Instruments &amp; Tools</p>
              <div className="tools-list">
                {tools.map((tool) => (
                  <span className="tool-chip" key={tool}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          <div className="roles-ledger reveal">
            {rolesAndWork.map((item) => (
              <div className="role-entry" key={`${item.title}-${item.organization}`}>
                <div className="role-date">
                  <span>{item.period}</span>
                  <span className="role-category">{item.category}</span>
                </div>

                <div>
                  <h3 className="role-title">
                    {item.title}, <span className="role-org">{item.organization}</span>
                  </h3>
                  <p className="role-desc">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
