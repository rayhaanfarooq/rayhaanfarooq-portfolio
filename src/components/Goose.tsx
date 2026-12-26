import styles from "./Goose.module.css";

/*
 * The goose that travels through the site. All three poses face right and take
 * their size from the box they are put in.
 */

/** `--step` (-1 to 1) swings the legs and nods the head. */
export function WalkingGoose({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`${styles.goose} ${className}`}
      viewBox="0 0 176 180"
      aria-hidden="true"
    >
      <g className={styles.legFar}>
        <path className={styles.leg} d="M88 132v40" />
        <path className={styles.foot} d="M82 180h25c0-5-9-11-16-12h-7z" />
      </g>
      <g className={styles.legNear}>
        <path className={styles.leg} d="M68 132v40" />
        <path className={styles.foot} d="M62 180h25c0-5-9-11-16-12h-7z" />
      </g>

      <path className={styles.black} d="M34 88L1 72c-1 10 5 22 16 31z" />
      <path
        className={styles.brown}
        d="M10 86c20 2 28-10 54-13 38-4 70 8 72 34 2 27-28 38-60 36-34-2-56-28-66-57z"
      />
      <path
        className={styles.white}
        d="M10 86c9 26 26 46 50 54-14-14-22-30-26-46-8-4-15-7-24-8z"
      />
      <path
        className={styles.cream}
        d="M116 80c12 5 20 14 20 27 2 27-24 37-52 36 24-10 36-34 32-63z"
      />

      <g className={styles.head}>
        <path className={styles.neck} d="M118 100c16-20-4-42 8-68" />
        <ellipse className={styles.black} cx="131" cy="27" rx="19" ry="16" />
        <path
          className={styles.beak}
          d="M146 17c12 2 22 8 25 13 1 3-1 5-4 5-8 2-16 2-24 0z"
        />
        <path className={styles.white} d="M121 46c-10-6-12-20-3-28 4 9 7 17 16 23-3 5-8 7-13 5z" />
        <circle className={styles.white} cx="137" cy="22" r="4.4" />
        <circle className={styles.black} cx="138.200" cy="22" r="2.500" />
      </g>

      <path className={styles.strap} d="M92 58c18 4 30 18 30 36 0 14-10 24-24 28" />
      <g className={styles.pack}>
        <rect className={styles.packShade} x="38" y="40" width="58" height="58" rx="13" />
        <rect className={styles.packBody} x="34" y="42" width="58" height="58" rx="13" />
        <rect className={styles.packShade} x="42" y="70" width="36" height="24" rx="7" />
        <path className={styles.packBody} d="M50 78h20" />
        <path className={styles.packShade} d="M34 56c0-9 5-14 13-14h32c8 0 13 5 13 14v3c-18 7-40 7-58 0z" />
        <rect className={styles.roll} x="33" y="24" width="60" height="20" rx="10" />
        <path className={styles.rollLines} d="M48 24v20M79 24v20M90 34a4 4 0 1 0-4 4" />
      </g>
      <path
        className={styles.wing}
        d="M24 98c22-12 60-13 84 6-6 22-52 28-84-6z"
      />
      <path className={styles.feathers} d="M54 106c7 5 13 7 21 7M70 101c7 5 13 7 21 6" />
    </svg>
  );
}

export function FlyingGoose({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`${styles.goose} ${className}`}
      viewBox="0 0 210 130"
      aria-hidden="true"
    >
      <path className={`${styles.wing} ${styles.flapFar}`} d="M84 62C92 36 86 18 76 4c24 6 46 30 40 60z" />
      <path className={styles.black} d="M36 66L2 58c0 10 6 16 18 20z" />
      <path className={styles.brown} d="M14 64c32-14 88-20 126-6-4 24-70 38-126 6z" />
      <path className={styles.white} d="M14 64c18 12 36 17 54 18-12-6-22-12-28-20-10 0-18 0-26 2z" />
      <path className={styles.cream} d="M118 53c10 1 16 3 22 5-2 12-20 21-42 24 14-8 20-18 20-29z" />
      <path className={styles.neckFlying} d="M132 63c18-2 30-9 46-11" />
      <ellipse className={styles.black} cx="182" cy="50" rx="13" ry="10.500" />
      <path className={styles.beak} d="M192 44c8 1 14 5 16 8-3 4-10 4-17 3z" />
      <path className={styles.white} d="M173 62c-5-5-5-14 1-18 2 7 5 11 10 15-3 4-7 5-11 3z" />
      <circle className={styles.white} cx="186" cy="47" r="2.800" />
      <circle className={styles.black} cx="186.700" cy="47" r="1.600" />
      <path className={`${styles.wing} ${styles.flapNear}`} d="M56 62C62 34 46 14 28 2c40 2 78 30 74 60-6 14-38 16-46 0z" />
    </svg>
  );
}

export function SleepingGoose({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`${styles.goose} ${className}`}
      viewBox="0 0 170 96"
      aria-hidden="true"
    >
      <path className={styles.black} d="M22 60L1 48c0 12 4 20 14 26z" />
      <path className={styles.brown} d="M8 62c14 0 26-18 60-22 46-5 90 10 92 34 1 16-12 22-26 22H44C24 96 12 82 8 62z" />
      <path className={styles.cream} d="M138 48c14 6 21 14 22 26 1 16-12 22-26 22h-22c22-8 32-26 26-48z" />
      <path className={styles.neckSleeping} d="M136 70c18-26 2-50-30-40" />
      <ellipse className={styles.black} cx="102" cy="36" rx="18" ry="14" transform="rotate(-16 102 36)" />
      <path className={styles.beak} d="M88 34c-10 3-18 9-20 15 7 4 18 2 27-4z" />
      <path className={styles.white} d="M103 50c10 1 17-6 16-16-6 1-9 5-18 7-3 4-2 8 2 9z" />
      <path className={styles.closedEye} d="M92 31c1 5 8 5 9-1" />
      <path className={styles.wing} d="M22 68c26-18 70-18 94 2-12 22-70 24-94-2z" />
      <path className={styles.feathers} d="M54 76c8 5 15 6 23 5M74 71c8 5 15 6 22 4" />
    </svg>
  );
}
