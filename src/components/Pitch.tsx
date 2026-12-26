import { WalkingGoose } from "./Goose";
import styles from "./Pitch.module.css";

/** The room, seen from the back row: fox, moose, parrot, cat and bee. */
function Audience() {
  return (
    <svg className={styles.audience} viewBox="0 0 600 150" aria-hidden="true">
      <g>
        <path fill="#d9672c" d="M12 150c0-34 16-50 44-50s44 16 44 50z" />
        <path fill="#ec8040" d="M18 74L12 26l28 20h32l28-20-6 48c0 24-16 38-38 38S18 98 18 74z" />
        <path fill="#8f3b14" d="M20 50l-4-16 13 10zM92 50l4-16-13 10z" />
      </g>
      <g>
        <path fill="#d9b98a" d="M158 58c-28 4-46-8-50-40 8 6 14 8 20 8-2-10 0-18 4-24 4 12 10 20 18 24 0-8 2-14 6-18 6 14 10 30 12 46zM202 58c28 4 46-8 50-40-8 6-14 8-20 8 2-10 0-18-4-24-4 12-10 20-18 24 0-8-2-14-6-18-6 14-10 30-12 46z" />
        <path fill="#6b4630" d="M124 150c0-34 20-52 56-52s56 18 56 52z" />
        <path fill="#6b4630" d="M150 68c-14-8-26-6-32 2 8 10 22 12 32 8zM210 68c14-8 26-6 32 2-8 10-22 12-32 8z" />
        <path fill="#7f553a" d="M146 78c0-22 14-34 34-34s34 12 34 34-12 38-34 38-34-16-34-38z" />
      </g>
      <g>
        <path fill="#c4322b" d="M264 150c0-32 14-48 40-48s40 16 40 48z" />
        <path fill="#ffd24a" d="M300 50c-10-8-14-18-12-30 8 4 12 10 14 16 2-10 8-16 16-20 2 14-2 26-10 34z" />
        <circle cx="304" cy="78" r="35" fill="#e2433a" />
        <path fill="#2f62ad" d="M272 150c-2-20 4-34 14-40 4 14 4 28 0 40zM336 150c2-20-4-34-14-40-4 14-4 28 0 40z" />
      </g>
      <g>
        <path fill="none" stroke="#5d6b75" strokeWidth="18" strokeLinecap="round" d="M454 140c14-22 18-54 16-92" />
        <path fill="#4c5861" d="M368 150c0-32 16-48 46-48s46 16 46 48z" />
        <path fill="#5d6b75" d="M378 78l-4-46 26 16h28l26-16-4 46c0 22-14 34-36 34s-36-12-36-34z" />
        <path fill="none" stroke="#4c5861" strokeWidth="5" strokeLinecap="round" d="M414 56v14M402 58v9M426 58v9" />
      </g>
      <g>
        <path fill="none" stroke="#1d2422" strokeWidth="5" strokeLinecap="round" d="M530 58c-4-18-12-28-24-32M550 58c4-18 12-28 24-32" />
        <path fill="#ffd24a" d="M496 150c0-32 14-46 44-46s44 14 44 46z" />
        <path fill="#1d2422" d="M498 134h84c2 5 2 10 2 16h-88c0-6 0-11 2-16z" />
        <path fill="#fff" d="M534 116c-18-20-42-18-44-4 0 14 26 20 44 12zM546 116c18-20 42-18 44-4 0 14-26 20-44 12z" />
        <circle cx="540" cy="82" r="30" fill="#1d2422" />
      </g>
    </svg>
  );
}

/** A goose, a slide and a room full of sponsors. */
export function Pitch({
  numbers,
}: {
  numbers: { value: string; label: string }[];
}) {
  return (
    <div className={styles.scene}>
      <div className={styles.room}>
        <div className={styles.screen}>
          <dl>
            {numbers.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className={styles.stage} />
        <div className={styles.goose}>
          <WalkingGoose />
          <span className={styles.pointer} />
        </div>
        <Audience />
      </div>
    </div>
  );
}
