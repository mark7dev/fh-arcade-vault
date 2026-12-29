import Link from "next/link";

export default function NotFound() {
  return (
    <div className="fade-in" style={{ textAlign: "center", padding: "96px 16px" }}>
      <h1
        className="pixel neon-magenta flicker"
        style={{ fontSize: "clamp(48px, 12vw, 96px)", margin: "0 0 24px" }}
      >
        404
      </h1>
      <p className="pixel neon-cyan" style={{ fontSize: 14, margin: "0 0 12px" }}>
        PANTALLA NO ENCONTRADA
      </p>
      <p style={{ color: "var(--ink-dim)", margin: "0 0 32px" }}>
        Este juego o esta página no está en el vault.
      </p>
      <Link href="/" className="btn lg">
        VOLVER AL VAULT
      </Link>
    </div>
  );
}
