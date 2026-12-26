import { countries, type StampShape } from "@/content/site";
import type { CSSProperties, ReactNode } from "react";
import styles from "./Passport.module.css";

/* Stamp outlines, drawn on a 200 × 140 card: a thick line and a thin one inside. */
const outlines: Record<StampShape, ReactNode> = {
  box: (
    <>
      <rect x="6" y="16" width="188" height="108" rx="12" />
      <rect className={styles.thin} x="14" y="24" width="172" height="92" rx="6" />
    </>
  ),
  round: (
    <>
      <circle cx="100" cy="70" r="66" />
      <circle className={styles.thin} cx="100" cy="70" r="58" />
    </>
  ),
  oval: (
    <>
      <ellipse cx="100" cy="70" rx="95" ry="62" />
      <ellipse className={styles.thin} cx="100" cy="70" rx="87" ry="54" />
    </>
  ),
  hexagon: (
    <>
      <path d="M42 10h116l36 60-36 60H42L6 70z" />
      <path className={styles.thin} d="M47 18h106l31 52-31 52H47L16 70z" />
    </>
  ),
};

/** A passport with a stamp for every country in the content file. */
export function Passport() {
  return (
    <div className={styles.passport}>
      <ul className={styles.pages}>
        {countries.map(({ name, hello, shape, ink, tilt }) => (
          <li
            key={name}
            style={{ "--ink-pad": ink, "--tilt": `${tilt}deg` } as CSSProperties}
          >
            <span className="visually-hidden">{name}</span>
            <svg viewBox="0 0 200 140" aria-hidden="true">
              {outlines[shape]}
              <path
                className={styles.plane}
                transform="translate(100 40) rotate(45) scale(.8)"
                d="M0-16c2.500 0 3.500 3 3.500 6v6L17 5v4L3.500 5v7l4.500 4v3L0 17l-8 2v-3l4.500-4V5L-17 9V5L-3.500-4v-6c0-3 1-6 3.500-6z"
              />
              <text className={styles.name} x="100" y="82">
                {name}
              </text>
              <text className={styles.hello} x="100" y="104">
                {hello}
              </text>
            </svg>
          </li>
        ))}
      </ul>
    </div>
  );
}
