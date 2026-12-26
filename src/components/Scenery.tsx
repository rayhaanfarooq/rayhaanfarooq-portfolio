import type { ReactNode } from "react";
import styles from "./Planet.module.css";

/*
 * Everything standing on the planet. Each drawing has its feet at (0, 0) and
 * grows upwards into negative y. `at` is where it stands, in degrees clockwise.
 */

export const RADIUS = 430;

function Pine({ x = 0, s = 1 }: { x?: number; s?: number }) {
  return (
    <g transform={`translate(${x} 4) scale(${s})`}>
      <path fill="#8a5a3a" d="M-5-20H5V4H-5z" />
      <path fill="#1f6b45" d="M0-104l25 44H12l22 42h-68l22-42h-13z" strokeLinejoin="round" />
      <path fill="#2d8558" d="M0-104v86h-34l22-42h-13z" />
    </g>
  );
}

function Mountains() {
  return (
    <g>
      <path fill="#6d7fa8" d="M-20 12L52-104 128 14z" />
      <path fill="#fff" d="M52-104L30-68l13 8 10-9 12 11 11-8z" />
      <path fill="#8496c0" d="M-118 14L-34-148 58 14z" />
      <path fill="#fff" d="M-34-148l-26 50 15 9 12-12 13 14 14-11z" />
    </g>
  );
}

function Tent() {
  return (
    <g>
      <path fill="#ffd24a" d="M-44 6L0-56 44 6z" />
      <path fill="#e5a91f" d="M0-56L44 6H16z" />
      <path fill="#12372f" d="M-14 6L0-30 14 6z" />
    </g>
  );
}

function Toronto() {
  return (
    <g>
      <path fill="#f08a9b" d="M-86 8v-74h34V8z" />
      <path fill="#ffd24a" d="M-54 8v-104h32V8z" />
      <path fill="#5a7fd0" d="M30 8v-88l32-14V8z" />
      <path fill="#f3f0ea" d="M60 8v-58h34V8z" />
      <path
        className={styles.windows}
        d="M-78-54h18M-78-40h18M-78-26h18M-78-12h18M-46-84h16M-46-70h16M-46-56h16M-46-42h16M-46-28h16M-46-14h16M38-70h16M38-56h16M38-42h16M38-28h16M38-14h16M68-38h18M68-24h18M68-10h18"
      />
      <path fill="#dfe4e6" d="M-9 10L-3-150h6L9 10z" />
      <path fill="#b9c3c7" d="M3-150L9 10H1z" />
      <path fill="#dfe4e6" d="M-17-128c0-8 6-12 17-12s17 4 17 12c0 7-7 11-17 11s-17-4-17-11z" />
      <path fill="#ff6d3a" d="M-17-129h34v5h-34z" />
      <path stroke="#dfe4e6" strokeWidth="3.500" strokeLinecap="round" d="M0-150v-44" />
    </g>
  );
}

function PeaceTower() {
  return (
    <g>
      <path fill="#d9b98a" d="M-84 8v-46h168V8z" />
      <path fill="#4fae95" d="M-90-38l14-22H76l14 22z" />
      <path fill="#e8cda3" d="M-19 8v-128h38V8z" />
      <path fill="#d9b98a" d="M7 8v-128h12V8z" />
      <path fill="#4fae95" d="M-23-120L0-176l23 56z" />
      <circle cx="0" cy="-98" r="12" fill="#fff" />
      <path stroke="#12372f" strokeWidth="2.500" strokeLinecap="round" fill="none" d="M0-106v8l6 4" />
      <path stroke="#12372f" strokeWidth="3" d="M0-176v-26" />
      <path fill="#e23c3c" d="M1-202h24v14H1z" />
      <path fill="#fff" d="M8-202h10v14H8z" />
      <path className={styles.windows} d="M-70-26v16M-54-26v16M-38-26v16M38-26v16M54-26v16M70-26v16M0-70v18M0-36v18" />
    </g>
  );
}

function Camel() {
  return (
    <g>
      <path stroke="#b97a36" strokeWidth="8" strokeLinecap="round" d="M-24-34V2M18-34V2" />
      <path stroke="#d2934a" strokeWidth="8" strokeLinecap="round" d="M-34-34V2M28-34V2" />
      <path
        fill="#d2934a"
        d="M-46-40c0-14 8-20 14-22 4-22 20-22 24-2 4 2 6 2 10 0 4-20 20-20 24 2 14 4 18 0 22-14 4-16 6-24 14-26 12-4 26 0 28 8 0 8-10 10-18 10-4 26-14 54-44 58h-50c-14 0-24-4-24-14z"
      />
      <path stroke="#b97a36" strokeWidth="4" strokeLinecap="round" fill="none" d="M-45-44c-8 6-8 14-7 20" />
      <circle cx="70" cy="-96" r="2.600" fill="#12372f" />
      <path fill="#e23c5e" d="M-10-62c8 4 14 4 20 0v26h-20z" />
      <path stroke="#ffd24a" strokeWidth="4" d="M-10-42h20" />
    </g>
  );
}

function Palm() {
  return (
    <g>
      <path stroke="#9a6638" strokeWidth="9" strokeLinecap="round" fill="none" d="M0 4c2-36 0-60 12-92" />
      <path
        fill="#2d8558"
        d="M12-88c-22-16-42-8-50 12 18-10 34-10 50-12zM12-88c-14-24-34-28-50-16 20 0 34 6 50 16zM12-88c4-26 24-34 42-24-18 4-30 12-42 24zM12-88c24-12 44 0 48 20-16-12-30-16-48-20z"
      />
      <circle cx="8" cy="-82" r="6" fill="#7a4a26" />
      <circle cx="18" cy="-80" r="6" fill="#7a4a26" />
    </g>
  );
}

function Whale() {
  return (
    <g>
      <path className={styles.spout} d="M22-52c0-18-2-26-14-30M22-52c0-18 2-26 14-30" />
      <path
        fill="#3d6fb6"
        d="M-52 14c-10-14-14-30-12-46-14-2-22-10-22-22 10 0 18 4 24 10 4-8 12-14 22-14 2 12-6 22-16 26 2 14 10 20 22 14 10-22 32-34 56-32 30 2 44 26 42 64z"
      />
      <path fill="#dcecf7" d="M64 14c2-10 2-16 0-22-16 8-40 8-58 2 4 10 10 16 18 20z" />
      <circle cx="42" cy="-22" r="3.400" fill="#12372f" />
    </g>
  );
}

function Sailboat() {
  return (
    <g>
      <path stroke="#8a5a3a" strokeWidth="5" d="M0-6v-98" />
      <path fill="#fff" d="M6-102c26 24 38 52 40 82H6z" />
      <path fill="#ff6d3a" d="M-6-90c-20 20-30 44-32 70h32z" />
      <path fill="#a3472a" d="M-48-12H52c-4 16-14 26-28 26h-44c-14 0-24-10-28-26z" />
    </g>
  );
}

function Lighthouse() {
  return (
    <g>
      <path fill="#fff" d="M-19 6l6-98h26l6 98z" />
      <path fill="#e23c3c" d="M-14.500-68L-13-92h26l1.500 24zM-17.500-20l1.500-24h32l1.500 24z" />
      <path fill="#12372f" d="M-18-98h36v6h-36z" />
      <path fill="#ffd24a" d="M-10-116h20v18h-20z" />
      <path fill="#e23c3c" d="M-14-116L0-132l14 16z" />
    </g>
  );
}

function Balloon() {
  return (
    <g className={styles.balloon}>
      <path stroke="#12372f" strokeWidth="2" d="M-14-128l4 24M14-128l-4 24" />
      <path fill="#ff6d3a" d="M0-226c-34 0-54 24-54 50 0 24 24 40 38 50h32c14-10 38-26 38-50 0-26-20-50-54-50z" />
      <path fill="#ffd24a" d="M0-226c-16 0-24 24-24 50 0 24 10 40 16 50H8c6-10 16-26 16-50 0-26-8-50-24-50z" />
      <path fill="#a3472a" d="M-12-104h24v18h-24z" />
    </g>
  );
}

function Canoe() {
  return (
    <g>
      <path fill="#e23c3c" d="M-52-18C-34-8 34-8 52-18 50 2 38 10 22 10h-44C-38 10-50 2-52-18z" />
      <path stroke="#8a5a3a" strokeWidth="4" strokeLinecap="round" d="M-10-38L18 8" />
      <path fill="#8a5a3a" d="M-14-48c6-2 10 2 12 10l-8 4c-6-6-8-12-4-14z" />
    </g>
  );
}

function EiffelTower() {
  return (
    <g>
      <path fill="#8a6a4f" d="M-5-178h10c2 60 10 116 38 184H22C16-14 8-24 0-24s-16 10-22 30h-21C-15-62-7-118-5-178z" />
      <path fill="#6d5240" d="M0-178h5c2 60 10 116 38 184H22C16-14 8-24 0-24z" />
      <path fill="#5a4334" d="M-27-50h54v8h-54zM-15-98h30v7h-30zM-8-150H8v5H-8z" />
      <path stroke="#5a4334" strokeWidth="3" strokeLinecap="round" d="M0-178v-20" />
    </g>
  );
}

function Windmill() {
  return (
    <g>
      <path fill="#b5563a" d="M-24 8l8-88h32l8 88z" />
      <path fill="#96432b" d="M4 8v-88h12l8 88z" />
      <path fill="#12372f" d="M-20-78c0-18 8-28 20-28s20 10 20 28zM-7 8v-24H7V8z" />
      <path fill="#ffe89f" d="M-6-58H6v12H-6z" />
      <g transform="translate(0 -86) rotate(24)">
        <path stroke="#5a4334" strokeWidth="4" strokeLinecap="round" d="M0-66V66M-66 0H66" />
        <path fill="#fff" d="M2-64h15v46H2zM-2 64h-15V18h15zM64 2v15H18V2zM-64-2v-15h46v15z" />
      </g>
      <circle cx="0" cy="-86" r="5" fill="#ffd24a" />
    </g>
  );
}

function LeaningTower() {
  return (
    <g transform="rotate(7)">
      <path fill="#f3ead8" d="M-23 10v-122h46V10zM-16-112v-22h32v22z" />
      <path fill="#dccfb4" d="M8 10v-122h15V10zM6-112v-22h10v22z" />
      <path fill="#c9b893" d="M-27-10h54v5h-54zM-27-36h54v5h-54zM-27-62h54v5h-54zM-27-88h54v5h-54zM-27-114h54v5h-54zM-19-138h38v5h-38z" />
      <path stroke="#8c7d5e" strokeWidth="5" strokeLinecap="round" d="M-14-20v5M0-20v5M14-20v5M-14-46v5M0-46v5M14-46v5M-14-72v5M0-72v5M14-72v5M-14-98v5M0-98v5M14-98v5M-6-124v4M6-124v4" />
    </g>
  );
}

function Moose() {
  return (
    <g>
      <path stroke="#4d3323" strokeWidth="8" strokeLinecap="round" d="M-20-34V2M20-34V2" />
      <path stroke="#6b4630" strokeWidth="8" strokeLinecap="round" d="M-32-34V2M9-34V2" />
      <path fill="#d9b98a" d="M34-84c-4-12-24-10-30-28 8 4 11 4 13 2-3-8-2-14 1-18 3 7 6 10 9 12 1-7 4-11 8-15 4 14 5 30 5 47zM42-84c4-10 20-10 28-26-7 2-10 2-12 0 3-7 3-12 1-16-4 6-7 8-10 10-1-6-3-10-6-13-4 14-5 28-5 45z" />
      <path fill="#7f553a" d="M-44-42c0-18 14-24 34-24 14 0 20-14 32-20 14-4 26 2 32 14l12 16c4 8-2 15-11 13-9-1-14-7-22-7-6 4-6 12-10 18-4 8-10 10-18 10h-30c-13 0-19-8-19-20z" />
      <path fill="#6b4630" d="M30-52c6 0 8 4 7 14-6-2-9-7-7-14z" />
      <circle cx="42" cy="-72" r="2.800" fill="#12372f" />
      <circle cx="60" cy="-53" r="2" fill="#12372f" />
    </g>
  );
}

/** One of Istanbul's many. */
function Cat() {
  return (
    <g>
      <path stroke="#4c5861" strokeWidth="7" strokeLinecap="round" fill="none" d="M-12 0c-20 2-26-14-16-26" />
      <path fill="#5d6b75" d="M-17 5c-6-26 2-46 17-50 15 4 20 26 17 50z" />
      <path fill="#fff" d="M2 5c-4-16-2-28 6-34 7 6 10 18 9 34z" />
      <path fill="#5d6b75" d="M-14-52l-2-24 13 9H9l12-9-1 24c0 12-8 18-17 18s-17-6-17-18z" />
      <path fill="#fff" d="M4-46c4-2 10-2 13 2-2 6-6 9-11 9-4-2-5-7-2-11z" />
      <circle cx="-2" cy="-54" r="2.600" fill="#12372f" />
      <circle cx="13" cy="-54" r="2.600" fill="#12372f" />
      <path fill="#ff9fb0" d="M6-48h6l-3 4z" />
    </g>
  );
}

const items: { at: number; node: ReactNode }[] = [
  { at: -4, node: <Pine /> },
  { at: 5, node: <Pine s={0.8} x={-6} /> },
  { at: 22, node: <Toronto /> },
  { at: 41, node: <Moose /> },
  { at: 54, node: <Balloon /> },
  { at: 57, node: <Canoe /> },
  { at: 74, node: <Sailboat /> },
  { at: 92, node: <Whale /> },
  { at: 112, node: <Lighthouse /> },
  { at: 128, node: <Palm /> },
  { at: 144, node: <Camel /> },
  { at: 160, node: <Palm /> },
  { at: 186, node: <Mountains /> },
  { at: 208, node: <Tent /> },
  { at: 218, node: <Cat /> },
  { at: 226, node: <LeaningTower /> },
  { at: 250, node: <Canoe /> },
  { at: 269, node: <EiffelTower /> },
  { at: 292, node: <PeaceTower /> },
  { at: 313, node: <Windmill /> },
  { at: 333, node: <Mountains /> },
];

const at = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return `${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`;
};

/** A piece of land along the rim from `from` to `to` degrees, with a soft coast. */
function land(from: number, to: number, depth: number) {
  const bays = Math.max(3, Math.round((to - from) / 13));
  const width = (to - from) / bays;
  const long = to - from > 180 ? 1 : 0;
  const coast = Array.from({ length: bays }, (_, i) => ({
    deg: to - (i + 0.5) * width,
    r: RADIUS - depth * [0.75, 1.3, 0.8, 1.15][i % 4],
  }));

  let d = `M${at(from, RADIUS)}A${RADIUS} ${RADIUS} 0 ${long} 1 ${at(to, RADIUS)}`;
  coast.forEach((point, i) => {
    const next = coast[i + 1];
    const end = next
      ? at((point.deg + next.deg) / 2, (point.r + next.r) / 2)
      : at(from, RADIUS);
    d += `Q${at(point.deg, point.r)} ${end}`;
  });
  return `${d}Z`;
}

export function Scenery() {
  return (
    <>
      {items.map(({ at: deg, node }) => (
        <g key={deg} transform={`rotate(${deg}) translate(0 ${-RADIUS})`}>
          {node}
        </g>
      ))}

      <circle r={RADIUS} fill="var(--sea)" />
      <path fill="var(--land)" d={land(-100, 48, 105)} />
      <path fill="var(--sand)" d={land(104, 175, 100)} />
      <path fill="var(--land)" d={land(172, 240, 120)} />
      <path fill="var(--land)" d="M-150-160c40-50 120-40 150 0 24 34-10 60-50 58-30 0-40 30-76 20-40-10-50-46-24-78z" />
      <path fill="var(--sand)" d="M90 60c30-26 80-10 86 26 4 30-30 44-58 36-34-8-54-40-28-62z" />
      <path fill="var(--land)" d="M-130 110c30-20 76 0 74 34-2 30-40 40-64 26-24-12-34-44-10-60z" />
      <path
        className={styles.waves}
        d="M90-190q12-14 24 0t24 0M200-60q12-14 24 0t24 0M-20 30q12-14 24 0t24 0M-280-20q12-14 24 0t24 0M-40 230q12-14 24 0t24 0M240 120q12-14 24 0t24 0M-240 210q12-14 24 0t24 0M60-60q12-14 24 0t24 0"
      />
    </>
  );
}
