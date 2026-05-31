"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const fillRef = useRef(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (fillRef.current) fillRef.current.style.strokeDashoffset = "317";
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section id="accueil" className="hero">
      <div className="hero-bg" />
      <div className="hero-grid" />
      <div className="container">
        <div className="hero-content">
          <div className="hero-uni">
            <span className="hero-uni-bar" />
            Université Virtuelle de Côte d&apos;Ivoire · Promotion 2025–2026
          </div>

          <div className="badge">
            <span className="badge-dot" />
            Projet Collectif Tutoré · Groupe 5
          </div>

          <h1 className="hero-title">
            <span className="hero-title-top">Visibilité Digitale</span>
            <span className="hero-title-bottom">des Commerces de Proximité</span>
          </h1>

          <p className="hero-desc">
            Stratégie de marketing digital adaptée aux sept commerces de la{" "}
            <strong style={{ color: "var(--accent)" }}>Rue Professeur Koné Tiémoman</strong>, commune
            d&apos;Abobo, Abidjan — pour passer d&apos;un score moyen de{" "}
            <strong style={{ color: "var(--gold-light)" }}>1,1/7</strong> à une présence numérique réelle.
          </p>

          <div className="hero-actions">
            <a href="#presentation" className="btn-primary" id="hero-cta-projet">
              📖 Découvrir le projet
            </a>
            <a href="#resultats" className="btn-secondary" id="hero-cta-resultats">
              📊 Voir les résultats
            </a>
          </div>

          <div className="hero-stats">
            {[
              { value: "7", label: "Commerces analysés" },
              { value: "1,1/7", label: "Score digital initial" },
              { value: "6", label: "Membres du groupe" },
              { value: "5", label: "Outils déployés" },
            ].map((s, i) => (
              <div key={i}>
                <div className="hero-stat-value">{s.value}</div>
                <div className="hero-stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
