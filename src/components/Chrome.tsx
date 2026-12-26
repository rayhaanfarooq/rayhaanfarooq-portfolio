"use client";

import { me } from "@/content/site";
import Link from "next/link";
import { useEffect, useState } from "react";
import styles from "./Chrome.module.css";

/** The hero's planet, small enough to be a letter. */
function PlanetO() {
  return (
    <svg className={styles.planet} viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r="22" fill="#4fb4e0" />
      <path
        fill="#23794c"
        d="M4 9.500C9 3 17-.5 25 .3c3 3 1 7-3 8-4 .8-3 5-7 7-4 1.800-5 6-9 5-3-.7-4-6-2-10.800zM28 17c4-4 12-3 15.500 1 1.300 8-1.500 15-6.500 19.500-5 .5-5-5-8-8s-4-9-1-12.500zM7 29c4-2 10 0 11 5 .6 4-1 7-4 8.500C9 40 4.500 36 2.500 31z"
      />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className={styles.wordmark}>
      <span className="visually-hidden">{me.name}</span>
      <span aria-hidden="true">
        Rayhaan Far
        <PlanetO />
        oq
      </span>
    </span>
  );
}

/** Floats over the page and follows it down. On phones the links fold into a menu. */
export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className={styles.space}>
      <div className={styles.bar}>
        <Link href="/" className={styles.home} onClick={close}>
          <Wordmark />
        </Link>
        <button
          type="button"
          className={styles.toggle}
          aria-expanded={open}
          aria-controls="menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <div id="menu" className={styles.menu} data-open={open}>
          <nav className={styles.nav} aria-label="Main">
            <Link href="/#work" onClick={close}>
              Work
            </Link>
            <Link href="/#projects" onClick={close}>
              Projects
            </Link>
            <Link href="/blog" onClick={close}>
              Blog
            </Link>
            <Link href="/#about" onClick={close}>
              About
            </Link>
          </nav>
          <a className={`button ${styles.resume}`} href={me.resume}>
            Résumé
          </a>
        </div>
      </div>
    </header>
  );
}
