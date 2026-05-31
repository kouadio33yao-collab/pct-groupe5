"use client";

const members = [
  {
    name: "ASSOUMOU Ange-Steve",
    initials: "AA",
    role: "Chargé de communication",
    desc: "Responsable de la stratégie de contenu et de la gestion des réseaux sociaux.",
    color: "#2d6a4f",
  },
  {
    name: "BARRO Brahima",
    initials: "BB",
    role: "Analyste terrain",
    desc: "En charge de l'enquête terrain, de la collecte des données et du scoring digital.",
    color: "#e76f51",
  },
  {
    name: "BARRY Alliou",
    initials: "BA",
    role: "Responsable technique",
    desc: "Configuration des outils numériques : Google My Business, WhatsApp Business.",
    color: "#264653",
  },
  {
    name: "TOSSOU Naomi Bénédicte",
    initials: "TN",
    role: "Chargée de rédaction",
    desc: "Rédaction du rapport, structuration des livrables et mise en forme des analyses.",
    color: "#6d28d9",
  },
  {
    name: "YAO Kouadio Franck-Aimé",
    initials: "YK",
    role: "Chef de projet & Dev",
    desc: "Coordination générale du groupe, développement du mini-site vitrine et déploiement.",
    color: "#d4a017",
  },
  {
    name: "ZODJI Emmanuel",
    initials: "ZE",
    role: "Stratège marketing",
    desc: "Élaboration du plan média, définition des objectifs SMART et suivi des KPIs.",
    color: "#0891b2",
  },
];

export default function Team() {
  return (
    <section id="equipe" className="section" style={{ background: "rgba(17, 26, 20, 0.5)" }}>
      <div className="container">
        <div className="team-header">
          <div>
            <div className="badge">
              <span className="badge-dot" />
              L&apos;équipe
            </div>
            <h2 className="section-title">Groupe 5 — Six étudiants,<br />un objectif commun</h2>
          </div>
          <p className="section-subtitle" style={{ maxWidth: 360, textAlign: "right" }}>
            Étudiants en Licence à l&apos;Université Virtuelle de Côte d&apos;Ivoire, promotion 2025–2026.
          </p>
        </div>

        <div className="team-grid">
          {members.map((m, i) => (
            <div className="card team-card" key={i} id={`team-member-${i + 1}`}>
              <div
                className="team-avatar"
                style={{ background: `linear-gradient(135deg, ${m.color}, ${m.color}99)` }}
              >
                {m.initials}
              </div>
              <div className="team-name">{m.name}</div>
              <div className="team-role">{m.role}</div>
              <p className="team-desc">{m.desc}</p>
            </div>
          ))}
        </div>

        {/* Encadreur */}
        <div>
          <h3
            style={{
              fontSize: "0.85rem",
              fontWeight: 700,
              color: "var(--text-muted)",
              letterSpacing: "1px",
              textTransform: "uppercase",
              marginBottom: 20,
            }}
          >
            Encadreur académique
          </h3>
          <div className="supervisor-card">
            <div className="supervisor-avatar">🎓</div>
            <div className="supervisor-info">
              <h3>Dr. Goblin Richmond Irie Bi</h3>
              <p>Docteur — Encadreur du Projet Collectif Tutoré</p>
              <span>
                Université Virtuelle de Côte d&apos;Ivoire (UVCI) · Promotion 2025–2026
              </span>
            </div>
            <div style={{ marginLeft: "auto" }}>
              <div
                style={{
                  background: "rgba(212, 160, 23, 0.1)",
                  border: "1px solid rgba(212, 160, 23, 0.3)",
                  borderRadius: 12,
                  padding: "12px 20px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--gold-light)" }}
                >
                  ★★★★★
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
                  Qualité d&apos;encadrement
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Remerciements */}
        <div
          className="card"
          style={{
            marginTop: 40,
            background:
              "linear-gradient(135deg, rgba(26, 71, 42, 0.1), rgba(244, 162, 97, 0.05))",
            borderColor: "rgba(45, 106, 79, 0.3)",
          }}
        >
          <h3
            style={{
              fontSize: "1rem",
              fontWeight: 700,
              color: "var(--text-primary)",
              marginBottom: 16,
            }}
          >
            💬 Remerciements
          </h3>
          <p
            style={{
              fontSize: "0.85rem",
              color: "var(--text-secondary)",
              lineHeight: 1.8,
              fontStyle: "italic",
            }}
          >
            Nous remercions sincèrement le{" "}
            <strong style={{ color: "var(--gold-light)" }}>
              Dr. Goblin Richmond Irie Bi
            </strong>{" "}
            pour la qualité de son encadrement et la pertinence de ses conseils académiques. Nos
            remerciements vont également à l&apos;<strong style={{ color: "var(--accent)" }}>
              Université Virtuelle de Côte d&apos;Ivoire (UVCI)
            </strong>{" "}
            et aux{" "}
            <strong style={{ color: "var(--accent)" }}>
              sept commerçants de la Rue Professeur Koné Tiémoman
            </strong>{" "}
            qui ont accepté de participer à cette étude.
          </p>
        </div>
      </div>
    </section>
  );
}
