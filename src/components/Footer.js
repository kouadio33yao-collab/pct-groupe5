"use client";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          {/* Brand */}
          <div className="footer-brand">
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div
                style={{
                  width: 36,
                  height: 36,
                  background: "linear-gradient(135deg, var(--primary-light), var(--accent))",
                  borderRadius: 10,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 900,
                  color: "white",
                  fontSize: "1rem",
                }}
              >
                G5
              </div>
              <div>
                <div style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "0.95rem" }}>
                  PCT Groupe 5
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>UVCI · 2025–2026</div>
              </div>
            </div>
            <p>
              Projet Collectif Tutoré — Stratégie de marketing digital pour les commerces de la Rue
              Professeur Koné Tiémoman, Abobo, Abidjan. Encadré par le Dr. Goblin Richmond Irie Bi.
            </p>
            <div style={{ marginTop: 16, display: "flex", gap: 8 }}>
              {["📘 Facebook", "📸 Instagram", "🎵 TikTok"].map((s, i) => (
                <span
                  key={i}
                  style={{
                    fontSize: "0.72rem",
                    padding: "4px 10px",
                    background: "rgba(45,106,79,0.15)",
                    border: "1px solid var(--border)",
                    borderRadius: 8,
                    color: "var(--text-muted)",
                  }}
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          {/* Links */}
          <div className="footer-links">
            <h4>Navigation</h4>
            <ul>
              {[
                { href: "#accueil", label: "Accueil" },
                { href: "#presentation", label: "Présentation" },
                { href: "#equipe", label: "L'équipe" },
                { href: "#avancement", label: "Avancement" },
                { href: "#resultats", label: "Résultats" },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Members */}
          <div className="footer-members">
            <h4>Membres du Groupe 5</h4>
            <ul>
              {[
                "ASSOUMOU Ange-Steve",
                "BARRO Brahima",
                "BARRY Alliou",
                "TOSSOU Naomi Bénédicte",
                "YAO Kouadio Franck-Aimé",
                "ZODJI Emmanuel",
              ].map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {year} PCT Groupe 5 — UVCI. Encadreur : Dr. Goblin Richmond Irie Bi.
          </p>
          <p>
            Rue Professeur Koné Tiémoman, Abobo, Abidjan — Côte d&apos;Ivoire 🇨🇮
          </p>
          <span className="footer-hashtag">#RueKoneTiemoman</span>
        </div>
      </div>
    </footer>
  );
}
