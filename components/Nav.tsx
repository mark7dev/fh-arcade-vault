"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { signOut, useUser } from "@/lib/session";

function NavView({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  const user = useUser();

  const home = pathname === "/" ? "active" : "";
  const library = pathname === "/biblioteca" || pathname.startsWith("/juegos") ? "active" : "";
  const hall = pathname === "/salon" ? "active" : "";
  const auth = pathname === "/auth" ? "active" : "";

  return (
    <>
      <nav className="av-nav">
        <Link href="/" className="logo" onClick={close}>
          <div className="logo-mark" />
          <div className="logo-text neon-cyan">
            ARCADE <span className="neon-magenta">VAULT</span>
          </div>
        </Link>
        <div className="links">
          <Link href="/" className={home}>
            Inicio
          </Link>
          <Link href="/biblioteca" className={library}>
            Biblioteca
          </Link>
          <Link href="/salon" className={hall}>
            Salón de la Fama
          </Link>
        </div>
        <div className="spacer" />
        <div className="coin-counter">
          <span className="coin" />
          <span>CRÉDITOS · 03</span>
        </div>
        {user ? (
          <button type="button" className="btn ghost auth-btn" onClick={signOut}>
            {user.name} ▾
          </button>
        ) : (
          <Link href="/auth" className="btn auth-btn">
            Iniciar Sesión
          </Link>
        )}
        <button
          type="button"
          className="btn ghost hamburger"
          onClick={() => setOpen(true)}
          aria-label="Menú"
          aria-expanded={open}
        >
          ≡
        </button>
      </nav>

      <div
        className={"av-mobile-backdrop" + (open ? " open" : "")}
        onClick={close}
      />
      <aside
        className={"av-mobile-panel" + (open ? " open" : "")}
        inert={!open}
      >
        <div className="pixel neon-cyan" style={{ fontSize: 11, marginBottom: 16 }}>
          MENÚ
        </div>
        <Link href="/" className={home} onClick={close}>
          Inicio
        </Link>
        <Link href="/biblioteca" className={library} onClick={close}>
          Biblioteca
        </Link>
        <Link href="/salon" className={hall} onClick={close}>
          Salón de la Fama
        </Link>
        <Link href="/auth" className={auth} onClick={close}>
          {user ? "Cuenta" : "Iniciar Sesión"}
        </Link>
        <div style={{ flex: 1 }} />
        <div
          className="pixel"
          style={{ fontSize: 9, color: "var(--ink-faint)", letterSpacing: "0.16em" }}
        >
          CRÉDITOS · 03
        </div>
      </aside>
    </>
  );
}

function ActiveNav() {
  return <NavView pathname={usePathname()} />;
}

export default function Nav() {
  // usePathname suspends on dynamic params outside generateStaticParams.
  return (
    <Suspense fallback={<NavView pathname="" />}>
      <ActiveNav />
    </Suspense>
  );
}
