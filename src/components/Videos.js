"use client";

export default function Videos() {
  return (
    <section id="medias" className="section" style={{ background: "rgba(17, 26, 20, 0.5)" }}>
      <div className="container">
        <div className="badge">
          <span className="badge-dot" />
          Médias
        </div>
        <h2 className="section-title" style={{ marginBottom: 8 }}>
          Vidéos du projet
        </h2>
        <p className="section-subtitle" style={{ marginBottom: 40 }}>
          Découvrez quelques moments capturés lors de notre intervention sur le terrain.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 24,
          }}
        >
          {/* Vidéo 1 */}
          <div className="card" style={{ padding: 16 }}>
            <video
              controls
              style={{
                width: "100%",
                borderRadius: 12,
                aspectRatio: "16/9",
                objectFit: "cover",
                background: "var(--bg-dark)",
              }}
            >
              <source src="/videos/video-1.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la balise vidéo.
            </video>
            <div style={{ marginTop: 12, fontWeight: 600, color: "var(--text-primary)" }}>
              Vidéo terrain 1
            </div>
          </div>

          {/* Vidéo 2 */}
          <div className="card" style={{ padding: 16 }}>
            <video
              controls
              style={{
                width: "100%",
                borderRadius: 12,
                aspectRatio: "16/9",
                objectFit: "cover",
                background: "var(--bg-dark)",
              }}
            >
              <source src="/videos/video-2.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la balise vidéo.
            </video>
            <div style={{ marginTop: 12, fontWeight: 600, color: "var(--text-primary)" }}>
              Vidéo terrain 2
            </div>
          </div>

          {/* Vidéo 3 */}
          <div className="card" style={{ padding: 16 }}>
            <video
              controls
              style={{
                width: "100%",
                borderRadius: 12,
                aspectRatio: "16/9",
                objectFit: "cover",
                background: "var(--bg-dark)",
              }}
            >
              <source src="/videos/video-3.mp4" type="video/mp4" />
              Votre navigateur ne supporte pas la balise vidéo.
            </video>
            <div style={{ marginTop: 12, fontWeight: 600, color: "var(--text-primary)" }}>
              Vidéo terrain 3
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
