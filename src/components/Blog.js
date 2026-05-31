"use client";
import { useState } from "react";

const articles = [
  {
    id: 1,
    cat: "Contexte",
    date: "Janvier 2026",
    readTime: "5 min",
    title: "Une rue vivante, numériquement muette — le paradoxe d'Abobo",
    excerpt:
      "La Rue Professeur Koné Tiémoman concentre sept commerces actifs qui servent leur quartier depuis des années. Leur score moyen de présence digitale : 1,1 sur 7. Comment expliquer ce paradoxe ?",
    gradient: "linear-gradient(90deg, #10b981, #34d399)",
    bgBadge: "rgba(16, 185, 129, 0.15)",
    colorBadge: "#34d399",
    content: (
      <>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Le numérique a changé la façon de faire du commerce partout dans le monde, et la Côte d'Ivoire suit ce mouvement. Le téléphone mobile s'est généralisé et l'accès à internet progresse. Aujourd'hui, beaucoup de clients cherchent un commerce sur leur téléphone avant de se déplacer.
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Ce travail porte sur la <strong>Rue Professeur Koné Tiémoman</strong>, une rue commerçante de la commune d'Abobo à Abidjan. Nous y avons étudié sept commerces : la Boutique Aliou, Garba Choco, Africa Couture, le Pressing Le Prestige, Fashion Coiffure, le Suprème Maquis et Alomon Marketing.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Un paradoxe en chiffres</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Tous ces commerces existent bien dans la rue, depuis des années, et rendent service au quartier. Mais en ligne, ils sont presque introuvables : leur <strong>score moyen de présence digitale n'est que de 1,1 sur 7</strong>.
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Ce n'est pas un problème de qualité. Ce n'est pas non plus un problème d'équipement : tous les commerçants disposent d'un smartphone connecté à internet et utilisent WhatsApp chaque jour. Le problème, c'est un <strong>décalage d'usage</strong>. Le téléphone qui sert à parler avec la famille pourrait servir à recevoir des commandes.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>La conséquence : une perte silencieuse et quotidienne</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Chaque jour, des habitants du quartier cherchent sur leur téléphone un restaurant, un pressing, un couturier. Et chaque jour, ces recherches ne trouvent pas les sept commerces de la rue. Ce n'est pas une vente perdue de temps en temps. C'est une <strong>fuite continue de clients potentiels</strong>, invisible dans les comptes parce que ces clients ne sont jamais venus.
        </p>
      </>
    ),
  },
  {
    id: 2,
    cat: "Diagnostic",
    date: "Février 2026",
    readTime: "7 min",
    title: "Commerce par commerce : cartographie du déficit de visibilité",
    excerpt:
      "Sept commerces, sept situations. Du pressing qui part le mieux armé (4/7) à la boutique et l'atelier qui démarrent à zéro. Une analyse précise, commerce par commerce.",
    gradient: "linear-gradient(90deg, #ef4444, #b91c1c)",
    bgBadge: "rgba(239, 68, 68, 0.15)",
    colorBadge: "#f87171",
    content: (
      <>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Le problème commun se présente différemment selon les commerces. Il faut donc faire ce point commerce par commerce, car on ne traite pas de la même façon un commerce déjà un peu organisé et un atelier totalement absent du numérique.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🏬 Boutique Aliou — 0/7</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Commerce général ouvert 24h/24, 7j/7. C'est le seul commerce de la rue ouvert en permanence, y compris la nuit. Cet horaire est un vrai atout — totalement invisible. Le responsable a clairement dit qu'il ne s'intéressait pas à la vente en ligne. Au manque de visibilité s'ajoute un frein de motivation : c'est le cas le plus difficile.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🍽️ Garba Choco — 1/7</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Restaurant de cuisine ivoirienne, spécialisé dans le garba. Devanture propre, fréquentation bonne. Potentiel de contenu visuel très élevé. Le responsable a cité TikTok de lui-même pendant l'enquête — c'est le cas le plus favorable pour lancer la stratégie.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>👔 Pressing Le Prestige — 4/7</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Le commerce le mieux organisé de la rue. Grande bannière avec tarifs, deux numéros visibles, Mobile Money de tous les opérateurs. C'est la base la plus solide. Il ne s'agit pas de tout construire, mais de <strong>prolonger en ligne ce qui existe déjà</strong>.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🌙 Suprème Maquis — 2/7</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Maquis nocturne ouvert de 18h à l'aube. Créneau unique dans la rue, sans concurrent direct. Sa clientèle décide à la dernière minute, sur son téléphone. L'absence en ligne est ici particulièrement coûteuse.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🪑 Alomon Marketing — 0/7</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Atelier d'artisanat et de menuiserie. Score le plus bas, mais motivation la plus haute de la rue. Fort potentiel de contenu visuel (meubles, objets finis). L'un des commerces où la stratégie peut avoir le plus d'impact.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🧵 Africa Couture & ✂️ Fashion Coiffure — 1/7 chacun</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Deux commerces avec des savoir-faire très visuels (confection, coiffure), mais une attitude d'attente : ils ne refusent pas le numérique, mais reportent son adoption. Approche progressive recommandée.
        </p>
      </>
    ),
  },
  {
    id: 3,
    cat: "Humain",
    date: "Février 2026",
    readTime: "6 min",
    title: "Cinq profils de commerçants face au numérique",
    excerpt:
      "Enthousiaste, motivé mais démuni, déjà structuré, hésitant, réfractaire. L'enquête a révélé cinq attitudes très différentes face au digital, qui déterminent toute la stratégie.",
    gradient: "linear-gradient(90deg, #f59e0b, #d97706)",
    bgBadge: "rgba(245, 158, 11, 0.15)",
    colorBadge: "#fbbf24",
    content: (
      <>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Les scores donnent une mesure objective de l'invisibilité, mais ils ne disent pas tout. Un même score peut cacher des situations humaines très différentes. Or c'est cette dimension humaine qui décide souvent si une solution est applicable.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Profil 1 — L'enthousiaste (Garba Choco)</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Prêt à agir tout de suite. Son responsable a cité TikTok de lui-même. C'est le profil idéal pour lancer la stratégie et obtenir des résultats rapides qui serviront d'exemple.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Profil 2 — Motivé mais démuni (Alomon Marketing)</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Reconnaît ne pas savoir comment faire et demande de l'aide. La volonté dépasse largement la maîtrise technique. C'est le profil le plus favorable car la demande d'accompagnement est claire.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Profil 3 — Déjà structuré (Pressing Le Prestige)</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          A la base numérique la plus développée de la rue et veut l'améliorer. C'est le plus proche d'une réussite et peut <strong>servir d'exemple aux autres</strong>.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Profil 4 — Ouvert en théorie, hésitant en pratique (Africa Couture, Fashion Coiffure)</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Ne refusent pas, mais reportent l'action. Ce profil demande une approche douce et progressive, qui mise sur la preuve par les résultats des autres.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Profil 5 — Réfractaire (Boutique Aliou)</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Refus clair du numérique. Ce profil ne se traite pas par l'insistance. Il faut le convaincre indirectement, par l'exemple des voisins, une fois les résultats visibles.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>La hiérarchie qui en découle</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Cette diversité impose une hiérarchie. Les 4 commerces prioritaires (Garba Choco, Pressing, Suprème Maquis, Alomon) sont accompagnés en premier. Africa Couture et Fashion Coiffure forment le groupe secondaire. La Boutique Aliou est approchée indirectement. Cette gradation n'est pas un renoncement — c'est ce qui rend l'action efficace.
        </p>
      </>
    ),
  },
  {
    id: 4,
    cat: "Stratégie",
    date: "Mars 2026",
    readTime: "8 min",
    title: "SWOT, positionnement et message central de la stratégie",
    excerpt:
      "L'analyse SWOT confirme que les outils sont accessibles et gratuits. Le positionnement est clair : « Rue Koné Tiémoman, une rue, mille services. »",
    gradient: "linear-gradient(90deg, #f4a261, #e76f51)",
    bgBadge: "rgba(244, 162, 97, 0.15)",
    colorBadge: "#f4a261",
    content: (
      <>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Le diagnostic posé, cette partie définit où l'on veut aboutir et par quel chemin. Elle formalise la stratégie de communication digitale pour la Rue Professeur Koné Tiémoman.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Le positionnement retenu</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          La Rue Professeur Koné Tiémoman est une rue de commerces de proximité authentiques, riche en savoir-faire locaux, et désormais accessible en ligne. Ce positionnement est ancré dans la réalité et tourné vers l'avenir.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Le message central</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          <em>« La Rue Professeur Koné Tiémoman et ses commerçants sont maintenant à portée de clic. »</em>
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Slogan opérationnel : <strong>« Rue Koné Tiémoman, une rue, mille services. »</strong>
        </p>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Hashtag officiel : <strong>#RueKoneTiemoman</strong> — utilisé sur toutes les publications de toutes les pages créées.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Le ton de la communication</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Chaleureux, simple, proche des habitants du quartier. Phrases directes, positives, tournées vers l'action. Langue principale : français courant, avec des expressions locales pour renforcer la proximité.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Les canaux retenus par cible</h3>
        <ul style={{ paddingLeft: "1.5rem", lineHeight: 1.7, color: "var(--text-secondary)" }}>
          <li style={{ marginBottom: "0.5rem" }}><strong>Google Maps / GMB</strong> : clientèle de proximité qui cherche</li>
          <li style={{ marginBottom: "0.5rem" }}><strong>Facebook</strong> : clientèle adulte locale, groupes du quartier</li>
          <li style={{ marginBottom: "0.5rem" }}><strong>Instagram / TikTok</strong> : clientèle passionnée de cuisine, couture, coiffure, artisanat</li>
          <li style={{ marginBottom: "0.5rem" }}><strong>WhatsApp Business</strong> : contact direct, commandes, réservations</li>
          <li style={{ marginBottom: "0.5rem" }}><strong>Mobile Money</strong> : facilitation du paiement pour tous</li>
        </ul>
      </>
    ),
  },
  {
    id: 5,
    cat: "Solutions",
    date: "Avril 2026",
    readTime: "10 min",
    title: "Les solutions retenues : sept déploiements sur mesure",
    excerpt:
      "Google My Business, WhatsApp Business, réseaux sociaux, Mobile Money, mini-site. Les mêmes cinq outils, appliqués différemment selon chaque commerce.",
    gradient: "linear-gradient(90deg, #8b5cf6, #6d28d9)",
    bgBadge: "rgba(139, 92, 246, 0.15)",
    colorBadge: "#a78bfa",
    content: (
      <>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Le principe directeur est constant : à chaque déficit identifié correspond une réponse précise, gratuite et adaptée à l'activité du commerce comme à la posture de son responsable.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🍽️ Garba Choco — La vitrine gourmande</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Fiche Google My Business pour apparaître dans les recherches « garba Abobo ». WhatsApp Business pour recevoir des commandes. <strong>Instagram + TikTok</strong> pour publier vidéos et photos de plats — un contenu très visuel et viral. Le responsable a cité TikTok lui-même : l'enthousiasme est là.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>👔 Pressing Le Prestige — Capitaliser sur la base existante</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Créer et valider une fiche Google complète avec tarifs. <strong>Facebook</strong> pour diffuser les offres et tarifs auprès du quartier. WhatsApp Business pour renseigner sur les délais et recevoir les demandes. La base de 4/7 devient le modèle de réussite de la rue.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🌙 Suprème Maquis — Synchroniser la présence avec la nuit</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Fiche Google avec horaires nocturnes (18h–aube) pour apparaître dans les recherches tardives. <strong>Publications Facebook programmées le soir</strong> pour toucher la clientèle nocturne au bon moment. WhatsApp Business pour la réservation de table.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>🪑 Alomon Marketing — Révéler un savoir-faire artisanal</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Partir de zéro avec la fiche Google, puis <strong>YouTube et Facebook</strong> pour montrer le processus de fabrication de A à Z. Un meuble qui prend forme en vidéo est un contenu exceptionnel sur les plateformes. Activation du Mobile Money en priorité.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>La boîte à outils commune</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Cinq outils, tous gratuits : Google My Business, WhatsApp Business, réseaux sociaux adaptés à chaque activité, Mobile Money et mini-site vitrine. L'adaptation porte sur le choix du réseau, le type de contenu et le moment de publication.
        </p>
      </>
    ),
  },
  {
    id: 6,
    cat: "Plan d'action",
    date: "Avril 2026",
    readTime: "6 min",
    title: "Plan d'action, calendrier et indicateurs de performance",
    excerpt:
      "Six étapes, un calendrier prévisionnel et des KPIs mesurables. Comment on transforme la stratégie en actions concrètes, avec un suivi hebdomadaire pour garantir les résultats.",
    gradient: "linear-gradient(90deg, #0891b2, #0e7490)",
    bgBadge: "rgba(8, 145, 178, 0.15)",
    colorBadge: "#22d3ee",
    content: (
      <>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Les 6 étapes du plan d'action</h3>
        <ul style={{ paddingLeft: "1.5rem", lineHeight: 1.7, color: "var(--text-secondary)", marginBottom: "1rem" }}>
          <li><strong>Étape 1</strong> — Diagnostic et analyse terrain (questionnaires, scoring, GPS)</li>
          <li><strong>Étape 2</strong> — Conception de la stratégie (SWOT, cibles, positionnement)</li>
          <li><strong>Étape 3</strong> — Création des fiches Google + configuration WhatsApp Business</li>
          <li><strong>Étape 4</strong> — Création et alimentation des pages réseaux sociaux</li>
          <li><strong>Étape 5</strong> — Suivi, formation des commerçants et mesure des KPIs</li>
          <li><strong>Étape 6</strong> — Mise en ligne du mini-site vitrine + rapport final</li>
        </ul>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Indicateurs de performance (KPIs)</h3>
        <ul style={{ paddingLeft: "1.5rem", lineHeight: 1.7, color: "var(--text-secondary)", marginBottom: "1rem" }}>
          <li>Nombre de fiches Google My Business actives (objectif : 7/7)</li>
          <li>Score moyen de présence digitale (objectif : ≥ 3,5/7)</li>
          <li>Abonnés par page (objectif : 100 en 4 semaines)</li>
          <li>Interactions par publication (objectif : 20 en 4 semaines)</li>
          <li>Taux d'adoption du Mobile Money (objectif : 100 %)</li>
          <li>Mini-site vitrine en ligne (objectif : avant la fin du projet)</li>
        </ul>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Rythme de contenu</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          1 à 2 publications par semaine par commerce, en formats légers adaptés aux connexions 2G/3G. Chaque publication porte le hashtag <strong>#RueKoneTiemoman</strong>.
        </p>
        <h3 style={{ marginTop: "1.5rem", marginBottom: "0.5rem", color: "var(--text-primary)" }}>Formation et autonomie</h3>
        <p style={{ marginBottom: "1rem", lineHeight: 1.7 }}>
          Chaque commerçant reçoit une courte formation et un <strong>guide illustré</strong> pour gérer seul ses comptes après le départ de l'équipe. L'objectif est l'autonomie totale, pour que la présence en ligne survive au projet.
        </p>
      </>
    ),
  },
];

export default function Blog() {
  const [activeArticle, setActiveArticle] = useState(null);

  // Pour bloquer le scroll du body quand le modal est ouvert
  if (typeof window !== "undefined") {
    if (activeArticle) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "auto";
  }

  return (
    <section id="blog" className="section">
      <div className="container">
        <div className="badge">
          <span className="badge-dot" />
          Blog & Articles
        </div>
        <h2 className="section-title" style={{ marginBottom: 8 }}>
          Nos articles de synthèse
        </h2>
        <p className="section-subtitle" style={{ marginBottom: 60 }}>
          Du diagnostic terrain aux solutions concrètes — le projet raconté en six articles détaillés.
        </p>

        {/* Grille des articles */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "24px",
          }}
        >
          {articles.map((article) => (
            <div
              key={article.id}
              className="card"
              style={{
                padding: 0,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                border: "1px solid rgba(255,255,255,0.05)",
                transition: "all 0.3s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-4px)";
                e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.5)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <div style={{ height: "6px", background: article.gradient }}></div>
              <div style={{ padding: "24px", display: "flex", flexDirection: "column", flexGrow: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px", fontSize: "0.75rem" }}>
                  <span
                    style={{
                      background: article.bgBadge,
                      color: article.colorBadge,
                      padding: "4px 10px",
                      borderRadius: "100px",
                      fontWeight: 600,
                    }}
                  >
                    {article.cat}
                  </span>
                  <span style={{ color: "var(--text-muted)" }}>{article.date}</span>
                  <span style={{ color: "var(--text-muted)" }}>· {article.readTime}</span>
                </div>
                <h3 style={{ fontSize: "1.2rem", fontWeight: 700, color: "var(--text-primary)", marginBottom: "12px", lineHeight: 1.4 }}>
                  {article.title}
                </h3>
                <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: "24px", flexGrow: 1 }}>
                  {article.excerpt}
                </p>
                <button
                  onClick={() => setActiveArticle(article)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "var(--accent)",
                    fontWeight: 600,
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    padding: 0,
                    textAlign: "left",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  Lire l'article <span style={{ fontSize: "1.1rem" }}>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODAL SYSTEM */}
      {activeArticle && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.8)",
            backdropFilter: "blur(5px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
            animation: "fadeIn 0.2s ease",
          }}
          onClick={() => setActiveArticle(null)}
        >
          <div
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "16px",
              width: "100%",
              maxWidth: "750px",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)",
              animation: "slideUp 0.3s ease",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ height: "6px", background: activeArticle.gradient }}></div>
            
            <button
              onClick={() => setActiveArticle(null)}
              style={{
                position: "absolute",
                top: "20px",
                right: "20px",
                width: "36px",
                height: "36px",
                borderRadius: "50%",
                background: "rgba(255,255,255,0.1)",
                border: "none",
                color: "white",
                fontSize: "1.2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "background 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
            >
              ✕
            </button>

            <div style={{ padding: "40px 40px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px", fontSize: "0.8rem" }}>
                <span
                  style={{
                    background: activeArticle.bgBadge,
                    color: activeArticle.colorBadge,
                    padding: "4px 12px",
                    borderRadius: "100px",
                    fontWeight: 600,
                  }}
                >
                  {activeArticle.cat}
                </span>
                <span style={{ color: "var(--text-muted)" }}>{activeArticle.date}</span>
                <span style={{ color: "var(--text-muted)" }}>· {activeArticle.readTime}</span>
              </div>
              
              <h2 style={{ fontSize: "1.8rem", fontWeight: 800, color: "var(--text-primary)", marginBottom: "32px", lineHeight: 1.3 }}>
                {activeArticle.title}
              </h2>

              <div style={{ color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                {activeArticle.content}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slideUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </section>
  );
}
