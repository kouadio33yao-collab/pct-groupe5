"use client";

const commerces = [
  { name: "Pressing Le Prestige", score: 4, width: "57%" },
  { name: "Suprème Maquis", score: 2, width: "29%" },
  { name: "Garba Choco", score: 1, width: "14%" },
  { name: "Africa Couture", score: 1, width: "14%" },
  { name: "Fashion Coiffure", score: 1, width: "14%" },
  { name: "Boutique Aliou", score: 0, width: "0%" },
  { name: "Alomon Marketing", score: 0, width: "0%" },
];

const toc = [
  { n: "1", title: "Problématique de visibilité", desc: "Diagnostic des 7 commerces et score digital moyen de 1,1/7" },
  { n: "2", title: "Stratégie de communication", desc: "Analyse SWOT, positionnement, cibles et objectifs SMART" },
  { n: "3", title: "Solutions par commerce", desc: "Google My Business, WhatsApp Business, réseaux sociaux" },
  { n: "4", title: "Plan média opérationnel", desc: "Calendrier, KPIs, liens plateformes et suivi d'avancement" },
];

export default function About() {
  return (
    <section id="presentation" className="section">
      <div className="container">
        {/* Header */}
        <div style={{ marginBottom: 60 }}>
          <div className="badge">
            <span className="badge-dot" />
            Présentation du projet
          </div>
          <h2 className="section-title">Un diagnostic terrain,<br />des solutions concrètes</h2>
          <p className="section-subtitle">
            Enquête menée auprès de sept commerces de la Rue Professeur Koné Tiémoman, Abobo — Abidjan.
            Un score digital moyen de <strong style={{color:'var(--accent)'}}>1,1/7</strong> pour des commerces
            qui méritent d&apos;être trouvés.
          </p>
        </div>

        {/* About Grid */}
        <div className="about-grid" style={{ marginBottom: 80 }}>
          <div className="about-content">
            <h3 style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 16 }}>
              Le paradoxe du commerce invisible
            </h3>
            <p className="section-subtitle" style={{ marginBottom: 24 }}>
              Sept commerces vivants, actifs, avec un vrai savoir-faire — mais absents du numérique,
              là où se décident aujourd&apos;hui de nombreux achats.
            </p>
            <ul className="about-list">
              {[
                "Tous les commerçants disposent d'un smartphone connecté",
                "Aucun n'avait de fiche Google My Business officielle",
                "Aucune page professionnelle active sur les réseaux sociaux",
                "Des outils 100% gratuits disponibles mais inexploités",
                "WhatsApp utilisé personnellement mais pas commercialement",
              ].map((item, i) => (
                <li key={i}>
                  <span className="about-list-icon">✓</span>
                  {item}
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <div className="card" style={{ padding: '20px 28px', flex: 1, minWidth: 150 }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--accent)' }}>4</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Commerces prioritaires</div>
              </div>
              <div className="card" style={{ padding: '20px 28px', flex: 1, minWidth: 150 }}>
                <div style={{ fontSize: '2rem', fontWeight: 900, color: 'var(--gold-light)' }}>5</div>
                <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Outils gratuits déployés</div>
              </div>
            </div>
          </div>

          {/* Score Visual */}
          <div className="about-visual">
            <div className="about-score-card">
              <div className="score-ring">
                <svg viewBox="0 0 120 120">
                  <defs>
                    <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--primary-light)" />
                      <stop offset="100%" stopColor="var(--accent)" />
                    </linearGradient>
                  </defs>
                  <circle className="score-ring-bg" cx="60" cy="60" r="52" />
                  <circle
                    className="score-ring-fill"
                    cx="60" cy="60" r="52"
                    style={{ strokeDashoffset: 327 }}
                  />
                </svg>
                <div className="score-center">
                  <span className="score-value">1,1</span>
                  <span className="score-max">/7</span>
                </div>
              </div>
              <p className="score-label">Score digital moyen initial de la rue</p>
              <div className="commerce-bars">
                {commerces.map((c, i) => (
                  <div className="commerce-bar-item" key={i}>
                    <span className="commerce-bar-name">{c.name.split(' ')[0]}</span>
                    <div className="commerce-bar-track">
                      <div className="commerce-bar-fill" style={{ width: c.width }} />
                    </div>
                    <span className="commerce-bar-score">{c.score}/7</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Sommaire */}
        <div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 24 }}>
            Structure du rapport
          </h3>
          <div className="toc-grid">
            {toc.map((t) => (
              <div className="card toc-card" key={t.n}>
                <div className="toc-number">{t.n}</div>
                <div className="toc-card-content">
                  <h3>{t.title}</h3>
                  <p>{t.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
