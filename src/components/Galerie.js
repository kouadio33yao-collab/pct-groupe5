"use client";
import CommerceFiche from "./CommerceFiche";

const commercesData = [
  {
    nom: "Garba Choco",
    categorie: "Restaurant",
    description:
      "Spécialisé dans la vente d'attiéké accompagné de poisson frit, communément appelé Garba, l'un des mets les plus appréciés de la gastronomie ivoirienne. Reconnu pour ses plats, son accueil chaleureux et son authenticité.",
    contact: "05 46 08 1213",
    horaires: "Ouvert tous les jours 7H–22H",
    imageFiche: "/images/commerces/garba-choco.jpg",
    imageGerant: "/images/logo.png",
    couleur: "#e76f51",
  },
  {
    nom: "Africa Couture",
    categorie: "Salon de couture",
    description:
      "Salon de couture spécialisé dans la confection de vêtements pour hommes, femmes et enfants, alliant élégance, qualité et savoir-faire. Réalise avec soin tuniques, robes, chemises et autres créations.",
    contact: "07 09 00 2759",
    horaires: "Ouvert tous les jours 7H–22H",
    imageFiche: "/images/commerces/africa-couture.jpg",
    imageGerant: "/images/logo.png",
    couleur: "#6d28d9",
  },
  {
    nom: "Alomon Marketing",
    categorie: "Menuiserie",
    description:
      "Entreprise de menuiserie spécialisée dans la fabrication de meubles, lits, armoires et divers équipements en bois. Référence locale dans le domaine de la menuiserie, proposant des solutions durables adaptées aux besoins de sa clientèle.",
    contact: "01 53 24 3284",
    horaires: "Ouvert tous les jours 7H–20H",
    imageFiche: "/images/commerces/alomon-marketing.jpg",
    imageGerant: "/images/logo.png",
    couleur: "#92400e",
  },
  {
    nom: "Pressing Le Prestige",
    categorie: "Pressing",
    description:
      "Pressing professionnel proposant des services de lavage, séchage et repassage à des tarifs clairs et affichés. Accepte tous les opérateurs Mobile Money disponibles en Côte d'Ivoire.",
    contact: "01 42 74 9145",
    horaires: "Ouvert tous les jours 7H–20H",
    imageFiche: "/images/commerces/pressing-prestige.jpg",
    imageGerant: "/images/logo.png",
    couleur: "#2d6a4f",
  },
  {
    nom: "Suprème Maquis",
    categorie: "Maquis nocturne",
    description:
      "Maquis unique de la rue, ouvert exclusivement le soir et la nuit de 18H jusqu'à l'aube. Le seul établissement du quartier disponible pour une clientèle nocturne cherchant un endroit ouvert tard.",
    contact: "À renseigner",
    horaires: "Ouvert tous les soirs 18H–Aube",
    imageFiche: "/images/commerces/supreme-maquis.jpg",
    imageGerant: "/images/logo.png",
    couleur: "#1e3a5f",
  },
  {
    nom: "Fashion Coiffure",
    categorie: "Salon de coiffure",
    description:
      "Salon de coiffure proposant des services de coupe, coiffure et soins capillaires. Des résultats très visuels qui méritent d'être montrés sur les réseaux sociaux pour attirer une clientèle plus large.",
    contact: "À renseigner",
    horaires: "Ouvert tous les jours 7H–20H",
    imageFiche: "/images/commerces/fashion-coiffure.jpg",
    imageGerant: "/images/logo.png",
    couleur: "#0891b2",
  },
  {
    nom: "Boutique Aliou",
    categorie: "Commerce général",
    description:
      "Commerce général de produits courants, ouvert 24h/24 et 7j/7. Le seul commerce de la rue disponible en permanence, y compris la nuit — un avantage unique à valoriser en ligne.",
    contact: "À renseigner",
    horaires: "Ouvert 24h/24 · 7j/7",
    imageGerant: "/images/logo.png",
    couleur: "#374151",
  },
];

export default function Galerie() {
  return (
    <section id="galerie" className="section">
      <div className="container">
        <div className="badge">
          <span className="badge-dot" />
          Les 7 commerces
        </div>
        <h2 className="section-title" style={{ marginBottom: 8 }}>
          Rue Koné Tiémoman —<br />une rue, mille services
        </h2>
        <p className="section-subtitle" style={{ marginBottom: 16 }}>
          Découvrez les sept commerces que nous avons accompagnés vers la visibilité digitale.
          Commune d&apos;Abobo, Abidjan 🇨🇮
        </p>

        {/* Hashtag banner */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "rgba(244,162,97,0.08)",
            border: "1px solid rgba(244,162,97,0.25)",
            borderRadius: 12,
            padding: "10px 20px",
            marginBottom: 48,
          }}
        >
          <span style={{ fontSize: "1.1rem" }}>📣</span>
          <span style={{ fontWeight: 700, color: "var(--accent)", fontSize: "1rem" }}>
            #RueKoneTiemoman
          </span>
          <span style={{ color: "var(--text-muted)", fontSize: "0.8rem" }}>
            · Suivez-nous sur Facebook, Instagram et TikTok
          </span>
        </div>

        {/* Grid des 7 commerces */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 24,
          }}
        >
          {commercesData.map((c, i) => (
            <CommerceFiche key={i} {...c} />
          ))}
        </div>

        {/* Note GPS */}
        <div
          className="card"
          style={{
            marginTop: 48,
            background: "linear-gradient(135deg, rgba(45,106,79,0.1), rgba(26,71,42,0.05))",
            display: "flex",
            alignItems: "center",
            gap: 20,
            flexWrap: "wrap",
            padding: "24px 32px",
          }}
        >
          <span style={{ fontSize: "2rem" }}>📍</span>
          <div>
            <h4 style={{ color: "var(--text-primary)", fontWeight: 700, marginBottom: 4 }}>
              Rue Professeur Koné Tiémoman — Abobo, Abidjan
            </h4>
            <p style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
              Toutes les coordonnées GPS des commerces sont disponibles en annexe du rapport.
              Retrouvez-les aussi sur Google Maps via leurs fiches Google My Business.
            </p>
          </div>
          <a
            href="https://maps.google.com/?q=Abobo+Abidjan"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
            style={{ marginLeft: "auto", fontSize: "0.85rem", padding: "10px 20px" }}
            id="btn-maps"
          >
            🗺 Voir sur Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}
