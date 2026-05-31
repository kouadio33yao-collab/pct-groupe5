"use client";

const commerces = [
  {
    icon: "🍽",
    name: "Garba Choco",
    type: "Restaurant — Cuisine ivoirienne",
    scoreBefore: 1,
    scoreAfter: 5,
    priority: "Prioritaire",
    priorityClass: "priority-high",
    actions: [
      "Fiche Google My Business créée",
      "WhatsApp Business configuré",
      "Page Instagram + TikTok actives",
      "Catalogue de plats publié",
      "Wave déjà accepté — mis en avant",
    ],
    color: "#e76f51",
  },
  {
    icon: "👕",
    name: "Pressing Le Prestige",
    type: "Pressing & Blanchisserie",
    scoreBefore: 4,
    scoreAfter: 7,
    priority: "Prioritaire",
    priorityClass: "priority-high",
    actions: [
      "Fiche Google My Business vérifiée",
      "Page Facebook professionnelle créée",
      "WhatsApp Business + catalogue tarifaire",
      "Tous opérateurs Mobile Money mis en avant",
      "Visuels avant/après publiés",
    ],
    color: "#2d6a4f",
  },
  {
    icon: "🌙",
    name: "Suprème Maquis",
    type: "Maquis nocturne (18h–aube)",
    scoreBefore: 2,
    scoreAfter: 5,
    priority: "Prioritaire",
    priorityClass: "priority-high",
    actions: [
      "Fiche Google avec horaires nocturnes",
      "Publications Facebook programmées le soir",
      "WhatsApp Business pour réservations",
      "Mobile Money ajouté",
      "Ambiance nuit mise en scène",
    ],
    color: "#1e3a5f",
  },
  {
    icon: "🪑",
    name: "Alomon Marketing",
    type: "Atelier d'artisanat & Menuiserie",
    scoreBefore: 0,
    scoreAfter: 5,
    priority: "Prioritaire",
    priorityClass: "priority-high",
    actions: [
      "Fiche Google My Business créée",
      "TikTok + YouTube : vidéos de fabrication",
      "WhatsApp Business + portfolio",
      "Mobile Money configuré",
      "Avant/après des créations publiés",
    ],
    color: "#92400e",
  },
  {
    icon: "✂️",
    name: "Africa Couture",
    type: "Salon de couture & Retouche",
    scoreBefore: 1,
    scoreAfter: 3,
    priority: "Secondaire",
    priorityClass: "priority-med",
    actions: [
      "Fiche Google créée",
      "Page Instagram avec photos de créations",
      "WhatsApp Business configuré",
      "Accompagnement progressif",
    ],
    color: "#6d28d9",
  },
  {
    icon: "💇",
    name: "Fashion Coiffure",
    type: "Salon de coiffure",
    scoreBefore: 1,
    scoreAfter: 3,
    priority: "Secondaire",
    priorityClass: "priority-med",
    actions: [
      "Fiche Google créée",
      "Instagram : photos avant/après coiffures",
      "WhatsApp Business configuré",
      "Formation planifiée",
    ],
    color: "#0891b2",
  },
  {
    icon: "🛒",
    name: "Boutique Aliou",
    type: "Commerce général (24h/24, 7j/7)",
    scoreBefore: 0,
    scoreAfter: 1,
    priority: "Tertiaire",
    priorityClass: "priority-low",
    actions: [
      "Fiche Google créée (horaires 24h/24)",
      "Convaincu par les résultats des voisins",
      "QR code vitrine reconfiguré",
    ],
    color: "#374151",
  },
];

const swot = {
  s: [
    "Tous les commerçants ont un smartphone connecté",
    "4 commerçants sur 7 très motivés",
    "4 commerces acceptent déjà le Mobile Money",
    "Métiers très visuels (cuisine, couture, artisanat)",
  ],
  w: [
    "Score digital moyen de 1,1/7",
    "Faible maîtrise des outils professionnels",
    "1 commerçant réfractaire, 2 hésitants",
    "Devantures en mauvais état pour plusieurs",
  ],
  o: [
    "Tous les outils proposés sont gratuits",
    "WhatsApp & Facebook très utilisés en Côte d'Ivoire",
    "TikTok en forte croissance en Afrique francophone",
    "Créneau nocturne unique pour le Suprème Maquis",
  ],
  t: [
    "Risque d'abandon des outils après le projet",
    "Instabilité connexion internet en zone 2G/3G",
    "Concurrents en ligne déjà présents",
    "Résistance au changement de certains commerçants",
  ],
};

export default function Resultats() {
  return (
    <section id="resultats" className="section" style={{ background: "rgba(17, 26, 20, 0.5)" }}>
      <div className="container">
        {/* Header */}
        <div className="resultats-intro">
          <div className="badge">
            <span className="badge-dot" />
            Résultats &amp; Livrables
          </div>
          <h2 className="section-title">Solutions déployées<br />commerce par commerce</h2>
          <p className="section-subtitle" style={{ margin: "0 auto" }}>
            Chaque commerce bénéficie d&apos;une stratégie sur mesure basée sur sa situation,
            sa motivation et ses spécificités. Objectif global : passer de <strong style={{color:"var(--accent)"}}>1,1/7</strong> à <strong style={{color:"var(--gold-light)"}}>3,5/7</strong>.
          </p>
        </div>

        {/* Commerces Grid */}
        <div className="resultats-grid" style={{ marginBottom: 80 }}>
          {commerces.map((c, i) => (
            <div className="card commerce-card" key={i} id={`commerce-${i + 1}`}>
              <div className="commerce-header">
                <div>
                  <div
                    className="commerce-icon"
                    style={{ background: `${c.color}22`, border: `1px solid ${c.color}44` }}
                  >
                    {c.icon}
                  </div>
                  <div className="commerce-name">{c.name}</div>
                  <div className="commerce-type">{c.type}</div>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "flex-end" }}>
                  <div className="commerce-score-badge" style={{ marginBottom: 4 }}>
                    <span style={{ fontSize: "0.6rem", color: "var(--text-muted)", marginBottom: 2 }}>Avant</span>
                    <span className="score-num">{c.scoreBefore}</span>
                    <span className="score-denom">/7</span>
                  </div>
                  <div style={{ fontSize: "0.9rem", color: "var(--accent)" }}>→</div>
                  <div className="commerce-score-badge" style={{ borderColor: "rgba(212,160,23,0.3)" }}>
                    <span style={{ fontSize: "0.6rem", color: "var(--text-muted)", marginBottom: 2 }}>Après</span>
                    <span className="score-num" style={{ background: "linear-gradient(135deg,var(--gold),var(--gold-light))", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>{c.scoreAfter}</span>
                    <span className="score-denom">/7</span>
                  </div>
                </div>
              </div>

              <ul className="commerce-actions-list">
                {c.actions.map((a, j) => (
                  <li key={j}>
                    <span className="action-check">✓</span>
                    {a}
                  </li>
                ))}
              </ul>

              <span className={`commerce-priority ${c.priorityClass}`}>
                {c.priority === "Prioritaire" ? "🔴" : c.priority === "Secondaire" ? "🟡" : "🔵"}{" "}
                {c.priority}
              </span>
            </div>
          ))}
        </div>

        {/* SWOT */}
        <div style={{ marginBottom: 80 }}>
          <h2 className="section-title" style={{ marginBottom: 8 }}>Analyse SWOT</h2>
          <p className="section-subtitle" style={{ marginBottom: 40 }}>
            Synthèse stratégique de la situation de la Rue Professeur Koné Tiémoman.
          </p>
          <div className="swot-grid">
            {[
              { key: "s", label: "Forces", emoji: "💪", items: swot.s, cls: "swot-s" },
              { key: "w", label: "Faiblesses", emoji: "⚠️", items: swot.w, cls: "swot-w" },
              { key: "o", label: "Opportunités", emoji: "🌟", items: swot.o, cls: "swot-o" },
              { key: "t", label: "Menaces", emoji: "🛡", items: swot.t, cls: "swot-t" },
            ].map((q) => (
              <div className={`card swot-card ${q.cls}`} key={q.key} id={`swot-${q.key}`}>
                <div className="swot-card-title">
                  <div className="swot-icon">{q.emoji}</div>
                  {q.label}
                </div>
                <ul className="swot-list">
                  {q.items.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Objectifs SMART */}
        <div>
          <h2 className="section-title" style={{ marginBottom: 8 }}>Objectifs SMART</h2>
          <p className="section-subtitle" style={{ marginBottom: 40 }}>
            7 objectifs mesurables définis pour transformer la stratégie en résultats concrets.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { n: 1, obj: "Créer une fiche Google My Business officielle pour les 7 commerces", deadline: "Étape 3" },
              { n: 2, obj: "Ouvrir 5 pages actives sur les réseaux sociaux (4 commerces + 1 page communautaire)", deadline: "Étape 4" },
              { n: 3, obj: "Configurer WhatsApp Business pour les 4 commerces prioritaires", deadline: "Étape 3" },
              { n: 4, obj: "Atteindre 100% d'adoption du Mobile Money parmi les 7 commerces", deadline: "Fin projet" },
              { n: 5, obj: "Faire passer le score moyen de 1,1/7 à au moins 3,5/7", deadline: "Fin projet" },
              { n: 6, obj: "Atteindre 100 abonnés et 20 interactions/publication sur chaque page", deadline: "+4 semaines" },
              { n: 7, obj: "Mettre en ligne le mini-site vitrine de la rue", deadline: "Étape 6" },
            ].map((o) => (
              <div
                key={o.n}
                className="card"
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  padding: "20px 28px",
                  flexWrap: "wrap",
                }}
                id={`smart-${o.n}`}
              >
                <div
                  style={{
                    width: 40,
                    height: 40,
                    background: "linear-gradient(135deg, var(--primary-light), var(--accent))",
                    borderRadius: 10,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    color: "white",
                    flexShrink: 0,
                  }}
                >
                  {o.n}
                </div>
                <p style={{ flex: 1, fontSize: "0.9rem", color: "var(--text-secondary)", margin: 0 }}>
                  {o.obj}
                </p>
                <span
                  style={{
                    fontSize: "0.75rem",
                    background: "rgba(45,106,79,0.15)",
                    border: "1px solid var(--border)",
                    color: "var(--accent)",
                    padding: "4px 14px",
                    borderRadius: 100,
                    fontWeight: 600,
                    flexShrink: 0,
                  }}
                >
                  📅 {o.deadline}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
