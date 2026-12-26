import goose from "./Goose.module.css";

/*
 * The goose's friends. The fliers share the flying goose's box and wingbeat, so
 * any of them can take its place. `--beat` keeps them from flapping in time.
 */

const INK = "#1d2422";
const far = goose.flapFar;
const near = goose.flapNear;

/** Poland's favourite bird. */
export function Stork() {
  return (
    <svg className={goose.goose} viewBox="0 0 210 130" aria-hidden="true">
      <g className={far}>
        <path fill="#dfe3dc" d="M84 62C92 36 86 18 76 4c24 6 46 30 40 60z" />
        <path fill={INK} d="M84 62C92 36 86 18 76 4c16 10 24 34 20 58z" />
      </g>
      <path fill="none" stroke="#e2553b" strokeWidth="4.500" strokeLinecap="round" d="M44 68L-6 76M46 75L-2 86" />
      <path fill="#fff" d="M20 64c28-14 82-20 114-6-6 24-68 38-114 6z" />
      <path fill="none" stroke="#fff" strokeWidth="12" strokeLinecap="round" d="M124 62c18-1 28-9 44-11" />
      <circle cx="170" cy="50" r="10" fill="#fff" />
      <path fill="#e2553b" d="M177 44l33 11-33 4z" />
      <circle cx="173" cy="48" r="2" fill={INK} />
      <g className={near}>
        <path fill="#eceee8" d="M56 62C62 34 46 14 28 2c40 2 78 30 74 60-6 14-38 16-46 0z" />
        <path fill={INK} d="M56 62C62 34 46 14 28 2c28 10 48 34 46 70-8 0-15-3-18-10z" />
      </g>
    </svg>
  );
}

export function Parrot() {
  return (
    <svg className={goose.goose} viewBox="0 0 210 130" aria-hidden="true">
      <path className={far} fill="#234b87" d="M84 62C92 36 86 18 76 4c24 6 46 30 40 60z" />
      <path fill="#2f62ad" d="M50 62L-8 76l6 12 58-8z" />
      <path fill="#c4322b" d="M50 58L4 66l4 10 46-2z" />
      <path fill="#e2433a" d="M30 62c28-18 84-26 116-8-4 32-74 42-116 8z" />
      <circle cx="152" cy="48" r="20" fill="#e2433a" />
      <path fill="#fff" d="M150 42c6-6 16-6 20 0 2 8-2 16-10 16-8-2-12-8-10-16z" />
      <path fill={INK} d="M168 38c14 0 20 12 12 28-4-6-8-9-15-9z" />
      <circle cx="160" cy="46" r="3" fill={INK} />
      <g className={near}>
        <path fill="#2f62ad" d="M56 62C62 34 46 14 28 2c40 2 78 30 74 60-6 14-38 16-46 0z" />
        <path fill="#ffd24a" d="M56 62c4-14 2-26-4-36 28 6 52 18 50 36-6 14-38 16-46 0z" />
        <path fill="#e2433a" d="M57 63c4-8 4-14 2-20 24 2 44 8 43 19-6 14-38 16-45 1z" />
      </g>
    </svg>
  );
}

export function Bee() {
  return (
    <svg className={goose.goose} viewBox="0 0 210 130" aria-hidden="true">
      <path className={far} fill="#e4f1f7" d="M104 50C96 22 112-2 130 4c18 8 6 38-14 48z" />
      <path fill={INK} d="M52 68l-20 8 20 8z" />
      <ellipse cx="98" cy="76" rx="52" ry="35" fill="#ffd24a" />
      <path fill="none" stroke={INK} strokeWidth="13" d="M66 50c-7 16-7 36 0 52M94 42c-7 20-7 48 0 68M122 45c6 18 6 44 0 62" />
      <circle cx="152" cy="70" r="21" fill={INK} />
      <path fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" d="M150 52c-1-12 5-20 13-22M160 54c3-10 10-15 19-15" />
      <circle cx="159" cy="66" r="6" fill="#fff" />
      <circle cx="161" cy="66" r="2.800" fill={INK} />
      <path className={near} fill="#fff" d="M96 52C62 44 48 10 68 2c24-6 42 24 38 48z" />
    </svg>
  );
}

export function Butterfly() {
  return (
    <svg className={goose.goose} viewBox="0 0 210 130" aria-hidden="true">
      <path className={far} fill="#c9569a" d="M112 66C110 30 134-2 152 8c16 14-6 48-32 62z" />
      <path fill="#7b4fa8" d="M104 78c-28-4-54 12-46 32 14 16 44-4 54-26z" />
      <g className={near}>
        <path fill="#e879b4" d="M106 72C66 64 34 24 56 6c30-14 62 26 60 62z" />
        <path fill="#ffd24a" d="M96 58C76 50 60 30 68 20c14-6 30 14 34 36z" />
      </g>
      <path stroke={INK} strokeWidth="10" strokeLinecap="round" d="M86 92l44-32" />
      <circle cx="136" cy="55" r="9" fill={INK} />
      <path fill="none" stroke={INK} strokeWidth="3.500" strokeLinecap="round" d="M140 48c4-12 12-18 22-18M143 52c8-8 16-11 25-8" />
    </svg>
  );
}

export function SleepingFox({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`${goose.goose} ${className}`}
      viewBox="0 0 190 96"
      aria-hidden="true"
    >
      <path fill="#d9672c" d="M36 96C22 58 58 22 104 22c48 0 82 32 80 74z" />
      <path fill="#b9501d" d="M182 72c10 14 2 24-16 24H92c-14 0-14-20 2-22 36-4 62 6 88-2z" />
      <path fill="#fff4e6" d="M92 96c-14 0-14-20 2-22 9-1 17-1 25 0-9 6-9 16 0 22z" />
      <path fill="#ec8040" d="M20 44L14 14l24 18h26l24-18-5 32c0 20-16 40-32 46-16-6-31-26-31-48z" />
      <path fill="#8f3b14" d="M22 34l-3-12 11 9zM80 34l3-12-11 9z" />
      <path fill="#fff4e6" d="M20 52c8 8 20 10 27 14 3 8 5 18 4 26C36 88 22 70 20 52zM82 52c-8 8-20 10-27 14-3 8-5 18-4 26 15-4 29-22 31-40z" />
      <ellipse cx="51" cy="88" rx="6" ry="4.500" fill={INK} />
      <path fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" d="M29 55c2 5 9 5 11 0M62 55c2 5 9 5 11 0" />
    </svg>
  );
}
