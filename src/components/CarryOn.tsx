"use client";

import { useEffect, useState, type ReactNode } from "react";
import styles from "./CarryOn.module.css";

const things: { name: string; art: ReactNode }[] = [
  {
    name: "Honey",
    art: (
      <>
        <path fill="#f0a21c" d="M18 40h64c8 6 10 14 10 24v40c0 10-6 16-16 16H24c-10 0-16-6-16-16V64c0-10 2-18 10-24z" />
        <path fill="#fff" d="M8 66h84v34H8z" />
        <path fill="#f0a21c" d="M50 72l10 5.500v11L50 94l-10-5.500v-11z" />
        <path fill="#e23c3c" d="M14 20h72v20H14z" />
        <path fill="#ffd24a" d="M18 46h8v14h-8z" />
      </>
    ),
  },
  {
    name: "Perfume",
    art: (
      <>
        <path fill="#12372f" d="M36 14h28v24H36z" />
        <path fill="#ffd24a" d="M42 38h16v10H42z" />
        <path fill="#ff9fb0" d="M18 48h64c6 0 10 4 10 10v52c0 6-4 10-10 10H18c-6 0-10-4-10-10V58c0-6 4-10 10-10z" />
        <path fill="#ff7d93" d="M8 84c28-10 56 8 84-2v28c0 6-4 10-10 10H18c-6 0-10-4-10-10z" />
        <path fill="#fff" d="M18 58h8v18h-8z" />
      </>
    ),
  },
  {
    name: "Boots",
    art: (
      <>
        <path fill="#a3623a" d="M14 22h44l4 36c16 4 32 10 34 30v18H10z" />
        <path fill="#7a4526" d="M14 22h44l1 12H13z" />
        <path fill="#12372f" d="M6 104h92v16H84l-4-6-6 6H58l-4-6-6 6H32l-4-6-6 6H6z" />
        <path stroke="#ffd24a" strokeWidth="5" strokeLinecap="round" d="M42 46l18-2M44 58l18-3M50 70l16-7" />
      </>
    ),
  },
  {
    name: "Skincare",
    art: (
      <>
        <path fill="#fff" d="M20 12h60l-8 82H28z" />
        <path fill="#dcecf7" d="M20 12h60l-1 10H21z" />
        <path fill="#4fb4e0" d="M24 44h52l-3 28H27z" />
        <path fill="#4fb4e0" d="M28 96h44v24H28z" />
        <path stroke="#3a93bb" strokeWidth="4" d="M38 98v20M50 98v20M62 98v20" />
      </>
    ),
  },
  {
    name: "Dumbbell",
    art: (
      <>
        <path fill="#8b9aa3" d="M20 78h60v12H20z" />
        <path fill="#2f3835" d="M12 54h18v60H12zM70 54h18v60H70z" />
        <path fill="#4a5754" d="M0 64h12v40H0zM88 64h12v40H88z" />
      </>
    ),
  },
  {
    name: "Controller",
    art: (
      <>
        <path fill="#2f62ad" d="M26 52h48c14 0 20 10 23 26l3 24c2 18-14 24-23 10l-8-12H31l-8 12C14 126-2 120 0 102l3-24c3-16 9-26 23-26z" />
        <path fill="#12372f" d="M20 66h8v7h7v8h-7v7h-8v-7h-7v-8h7z" />
        <circle cx="77" cy="67" r="5" fill="#ffd24a" />
        <circle cx="77" cy="86" r="5" fill="#ff9fb0" />
        <circle cx="67" cy="76.500" r="5" fill="#8fd6a8" />
        <circle cx="87" cy="76.500" r="5" fill="#ff6d3a" />
        <path fill="#fff" d="M43 66h14v6H43z" />
      </>
    ),
  },
];

/** Things he likes, and a suitcase to put them in. */
export function CarryOn() {
  const [packed, setPacked] = useState<string[]>([]);
  const [closed, setClosed] = useState(false);
  const full = packed.length === things.length;

  // Let the last thing land before the lid comes down.
  useEffect(() => {
    const timer = setTimeout(() => setClosed(full), full ? 600 : 0);
    return () => clearTimeout(timer);
  }, [full]);

  const toggle = (name: string) =>
    setPacked((now) =>
      now.includes(name) ? now.filter((n) => n !== name) : [...now, name],
    );

  return (
    <div className={styles.frame}>
      <div className={styles.stage} data-closed={closed}>
        <span className={`${styles.shelf} ${styles.shelfLeft}`} />
        <span className={`${styles.shelf} ${styles.shelfRight}`} />

        <span className={styles.handle} />
        <span className={styles.lid} />
        <span className={styles.inside} />

        {things.map(({ name, art }, i) => (
          <button
            key={name}
            type="button"
            className={styles.thing}
            data-thing={i}
            aria-pressed={packed.includes(name)}
            aria-label={`Pack ${name.toLowerCase()}`}
            disabled={closed}
            onClick={() => toggle(name)}
          >
            <svg viewBox="0 0 100 120" aria-hidden="true">
              {art}
            </svg>
            <span className={styles.label}>{name}</span>
          </button>
        ))}

        <span className={styles.front}>
          <span className={styles.latch} />
          <span className={styles.latch} />
        </span>
      </div>

      <div className={styles.status}>
        <p aria-live="polite">
          {full
            ? "All packed. Where to?"
            : packed.length === 0
              ? "Tap something to pack it."
              : `${packed.length} of ${things.length} packed`}
        </p>
        {packed.length > 0 && (
          <button
            type="button"
            className={styles.unpack}
            onClick={() => setPacked([])}
          >
            Unpack
          </button>
        )}
      </div>
    </div>
  );
}
