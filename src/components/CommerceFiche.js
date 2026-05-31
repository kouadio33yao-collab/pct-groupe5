"use client";
import Image from "next/image";

/**
 * Composant réutilisable pour afficher la fiche d'un commerce
 * comme sur les flyers officiels de la Rue Koné Tiémoman.
 * Placez vos images dans : public/images/commerces/
 */
export default function CommerceFiche({
  nom,
  categorie,
  description,
  contact,
  horaires = "Ouvert tous les jours 7H–22H",
  lieu = "Abobo · Rue Koné Tiémoman",
  imageFiche = null,    // ex: "/images/commerces/garba-choco-fiche.jpg"
  imageGerant = null,   // ex: "/images/commerces/garba-choco-gerant.jpg"
  couleur = "#e76f51",
}) {
  return (
    <div
      className="card"
      style={{
        padding: 0,
        overflow: "hidden",
        border: `1px solid ${couleur}33`,
      }}
    >
      {/* Entête avec image de la fiche si disponible */}
      {imageFiche ? (
        <div style={{ position: "relative", width: "100%", aspectRatio: "4/3", overflow: "hidden" }}>
          <Image
            src={imageFiche}
            alt={`Fiche ${nom}`}
            fill
            style={{ objectFit: "cover" }}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to bottom, transparent 40%, rgba(10,15,13,0.95) 100%)",
            }}
          />
          {/* Badge catégorie */}
          <div
            style={{
              position: "absolute",
              top: 16,
              left: 16,
              background: couleur,
              color: "white",
              fontSize: "0.7rem",
              fontWeight: 700,
              padding: "4px 12px",
              borderRadius: 100,
              textTransform: "uppercase",
              letterSpacing: "0.5px",
            }}
          >
            {categorie}
          </div>
          {/* Nom en bas de l'image */}
          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              padding: "16px 20px",
            }}
          >
            <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "white", margin: 0 }}>
              {nom}
            </h3>
          </div>
        </div>
      ) : (
        /* Entête sans image */
        <div
          style={{
            background: `linear-gradient(135deg, ${couleur}22, ${couleur}11)`,
            borderBottom: `1px solid ${couleur}33`,
            padding: "20px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                color: couleur,
                textTransform: "uppercase",
                letterSpacing: "1px",
                marginBottom: 4,
              }}
            >
              {categorie}
            </div>
            <h3 style={{ fontSize: "1.1rem", fontWeight: 800, color: "var(--text-primary)" }}>
              {nom}
            </h3>
          </div>
        {/* Logo du projet à la place du gérant */}
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: "50%",
              background: `${couleur}33`,
              border: `2px solid ${couleur}55`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
            }}
          >
            <Image src="/images/logo.png" alt="Logo Rue Koné Tiémoman" fill style={{ objectFit: "cover" }} />
          </div>
        </div>
      )}

      {/* Corps */}
      <div style={{ padding: "20px 24px" }}>
        {/* Photo gérant + description (quand image fiche dispo) */}
        {imageFiche && imageGerant && (
          <div style={{ display: "flex", gap: 12, marginBottom: 14 }}>
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: "50%",
                overflow: "hidden",
                position: "relative",
                flexShrink: 0,
                border: `2px solid ${couleur}55`,
              }}
            >
              <Image src={imageGerant} alt="Gérant" fill style={{ objectFit: "cover" }} />
            </div>
            <div style={{ fontSize: "0.75rem", color: "var(--text-muted)", fontStyle: "italic" }}>
              Gérant
            </div>
          </div>
        )}

        <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.7, marginBottom: 16 }}>
          {description}
        </p>

        {/* Contact + horaires */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            borderTop: "1px solid var(--border)",
            paddingTop: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>📞 {contact}</span>
            <span
              style={{
                fontSize: "0.7rem",
                background: "rgba(34,197,94,0.12)",
                border: "1px solid rgba(34,197,94,0.25)",
                color: "#4ade80",
                padding: "2px 8px",
                borderRadius: 100,
                fontWeight: 600,
              }}
            >
              ✓ Ouvert
            </span>
          </div>
          <div style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>
            🕐 {horaires} &nbsp;·&nbsp; 📍 {lieu}
          </div>
        </div>
      </div>
    </div>
  );
}
