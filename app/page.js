import Image from 'next/image';
import photo from './pratham.png';
import {
  CursorGlow,
  Reveal,
  Counter,
  Tilt,
  CompareBars,
  TrendLine,
  Nav,
  CopyEmail,
} from './components/Interactive';
import {
  profile,
  impact,
  cases,
  experience,
  skills,
  metrics,
  projects,
  education,
  certifications,
} from './data';

const links = [
  { href: '#results', label: 'Results' },
  { href: '#about', label: 'About' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

const platforms = ['Meta Ads', 'Google Ads', 'GA4', 'Google Tag Manager', 'Zoho CRM', 'HubSpot', 'Salesforce Marketing Cloud', 'Power BI', 'SQL', 'Odoo'];

const process = [
  { t: 'Segment', d: 'Find the audiences that matter and split them by intent, stage and value.' },
  { t: 'Test', d: 'A/B test creatives, copy and audiences with clear success metrics.' },
  { t: 'Scale', d: 'Move budget to winners with ABO/CBO and bidding strategy; cut what drags.' },
  { t: 'Track', d: 'Wire GA4, GTM and CRM so every lead is traced through to sales.' },
];

function Star() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.3 5.8 21l1.6-7L2 9.2l7.1-.6z" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <CursorGlow />
      <div className="bg-grid" aria-hidden="true" />
      <Nav links={links} email={profile.email} />

      <main id="top">
        {/* HERO */}
        <section className="hero wrap">
          <div className="hero-copy">
            <Reveal>
              <p className="pill">
                <Star /> {profile.award}
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1>
                <span className="grad">{profile.name}</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="hero-role">
                {profile.role} <span className="dim">· {profile.focus}</span>
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="lead">
                I turn ad spend into qualified pipeline and profitable growth: scaling ROAS from 2.2x to 4.2x, cutting
                cost per lead by 20% and lifting high-intent lead relevance from 8% to 45%.
              </p>
            </Reveal>
            <Reveal delay={0.32} className="cta-row">
              <a className="btn" href="#results">
                See my results <Arrow />
              </a>
              <a className="btn btn-ghost" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </Reveal>
          </div>

          <Reveal className="hero-visual" delay={0.1} y={40}>
            <div className="orbit">
              <div className="ring" aria-hidden="true" />
              <div className="ring ring-2" aria-hidden="true" />
              <div className="photo">
                <Image src={photo} alt="Portrait of Pratham Singh" priority />
              </div>
              <div className="chip chip-a">
                <small>ROAS</small>
                <b>4.2x</b>
              </div>
              <div className="chip chip-b">
                <small>Cost per lead</small>
                <b>−20%</b>
              </div>
              <div className="chip chip-c">
                <small>Lead relevance</small>
                <b>8% → 45%</b>
              </div>
            </div>
          </Reveal>
        </section>

        <div className="marquee" aria-label="Platforms I work with">
          <div className="marquee-track">
            {[...platforms, ...platforms].map((p, i) => (
              <span key={i} aria-hidden={i >= platforms.length}>
                {p}
              </span>
            ))}
          </div>
        </div>

        {/* IMPACT COUNTERS */}
        <section className="wrap impact" aria-label="Headline results">
          {impact.map((m, i) => (
            <Reveal key={m.label} delay={i * 0.08} className="stat">
              <div className="stat-num">
                <Counter value={m.value} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} />
              </div>
              <p className="stat-label">{m.label}</p>
              <p className="stat-note">{m.note}</p>
            </Reveal>
          ))}
        </section>

        {/* RESULTS DASHBOARD */}
        <section id="results" className="wrap section">
          <Reveal className="section-head">
            <p className="kicker">Campaign results</p>
            <h2>Numbers that moved the business</h2>
            <p className="sub">
              Each card is a real result from my work, shown the way an ads dashboard would show it: before, after and
              what I changed to get there.
            </p>
          </Reveal>

          <div className="dash">
            {cases.map((c, i) => (
              <Reveal key={c.id} delay={(i % 2) * 0.1}>
                <Tilt className="card dash-card">
                  <div className="dash-top">
                    <span className="live-dot" aria-hidden="true" />
                    <span className="dash-platform">{c.platform}</span>
                    <span className="dash-company">{c.company}</span>
                  </div>
                  <div className="dash-main">
                    <div>
                      <p className="dash-metric">{c.metric}</p>
                      <p className={`dash-delta ${c.good}`}>{c.delta}</p>
                    </div>
                    <TrendLine good={c.good} />
                  </div>
                  <h3>{c.title}</h3>
                  <CompareBars before={c.before} after={c.after} unit={c.unit} indexed={c.indexed} good={c.good} />
                  <p className="dash-how">
                    <b>How:</b> {c.how}
                  </p>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="wrap section about">
          <Reveal className="about-text">
            <p className="kicker">About</p>
            <h2>Data first, creative always, every lead accounted for</h2>
            <p className="body">{profile.summary}</p>
            <p className="body">
              My background in business administration keeps me focused on what leadership actually cares about:
              efficient acquisition, pipeline quality and revenue. I&apos;m comfortable owning budgets, reporting to
              stakeholders and working closely with sales teams.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="about-side">
            <Tilt className="card award">
              <div className="award-icon">
                <Star />
              </div>
              <p className="award-title">{profile.award}</p>
              <p className="award-text">Recognised for contribution to project delivery and business objectives.</p>
            </Tilt>
            <ol className="process">
              {process.map((p, i) => (
                <li key={p.t}>
                  <span className="step">{i + 1}</span>
                  <div>
                    <b>{p.t}</b>
                    <p>{p.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="wrap section">
          <Reveal className="section-head">
            <p className="kicker">Experience</p>
            <h2>Where I&apos;ve delivered</h2>
          </Reveal>
          <div className="timeline">
            {experience.map((job, i) => (
              <Reveal key={job.company} delay={i * 0.08} className="tl-item">
                <div className={`tl-dot ${job.current ? 'current' : ''}`} aria-hidden="true" />
                <Tilt className="card tl-card" max={4}>
                  <div className="tl-head">
                    <div>
                      <h3>{job.role}</h3>
                      <p className="tl-company">{job.company}</p>
                    </div>
                    <span className={`tl-period ${job.current ? 'current' : ''}`}>{job.period}</span>
                  </div>
                  <ul>
                    {job.points.map((p) => (
                      <li key={p}>{p}</li>
                    ))}
                  </ul>
                </Tilt>
              </Reveal>
            ))}
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="wrap section">
          <Reveal className="section-head">
            <p className="kicker">Skills &amp; tools</p>
            <h2>The full-funnel stack</h2>
          </Reveal>
          <div className="skills">
            {skills.map((s, i) => (
              <Reveal key={s.group} delay={i * 0.07}>
                <Tilt className="card skill-card">
                  <h3>{s.group}</h3>
                  <div className="tags">
                    {s.items.map((t) => (
                      <span key={t} className="tag">
                        {t}
                      </span>
                    ))}
                  </div>
                </Tilt>
              </Reveal>
            ))}
          </div>
          <Reveal className="metrics-row">
            <span className="metrics-label">Metrics I optimise</span>
            <div className="tags">
              {metrics.map((m) => (
                <span key={m} className="tag tag-metric">
                  {m}
                </span>
              ))}
            </div>
          </Reveal>
        </section>

        {/* PROJECTS + CREDENTIALS */}
        <section className="wrap section">
          <Reveal className="section-head">
            <p className="kicker">Projects</p>
            <h2>Marketing automation builds</h2>
          </Reveal>
          <div className="projects">
            {projects.map((p, i) => (
              <Reveal key={p.name} delay={i * 0.1}>
                <Tilt className="card project">
                  <span className="project-tool">{p.tool}</span>
                  <h3>{p.name}</h3>
                  <ul>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </Tilt>
              </Reveal>
            ))}
          </div>

          <div className="creds">
            <Reveal className="card cred">
              <p className="kicker">Education</p>
              {education.map((e) => (
                <div key={e.title} className="cred-item">
                  <b>{e.title}</b>
                  <span>{e.place}</span>
                </div>
              ))}
            </Reveal>
            <Reveal delay={0.1} className="card cred">
              <p className="kicker">Certifications</p>
              {certifications.map((c) => (
                <div key={c} className="cred-item">
                  <b>{c}</b>
                </div>
              ))}
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="wrap section">
          <Reveal className="contact">
            <div className="contact-glow" aria-hidden="true" />
            <p className="kicker">Contact</p>
            <h2>Looking for someone to grow your pipeline?</h2>
            <p className="sub">
              I&apos;m open to performance marketing roles in D2C and B2B. The fastest way to reach me is email.
            </p>
            <div className="contact-links">
              <a className="contact-card" href={`mailto:${profile.email}`}>
                <small>Email</small>
                <b>{profile.email}</b>
              </a>
              <a className="contact-card" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <small>LinkedIn</small>
                <b>{profile.linkedinLabel}</b>
              </a>
            </div>
            <div className="cta-row center">
              <a className="btn" href={`mailto:${profile.email}`}>
                Email Pratham <Arrow />
              </a>
              <CopyEmail email={profile.email} />
            </div>
          </Reveal>
        </section>
      </main>

      <footer className="wrap footer">
        <span>© {new Date().getFullYear()} Pratham Singh</span>
        <span className="dim">Performance Marketing · D2C &amp; B2B</span>
      </footer>
    </>
  );
}
