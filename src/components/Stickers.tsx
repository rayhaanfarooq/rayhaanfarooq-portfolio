"use client";

import { logos } from "@/content/logos";
import type { Luggage } from "@/content/site";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
} from "react";
import { FlyingGoose } from "./Goose";
import styles from "./Stickers.module.css";

type Look = {
  shape: "tile" | "round" | "hexagon" | "pill" | "word";
  /** Sticker colour, then the colour of the logo and name on it. */
  colours: [string, string];
  /** The logo already spells the name. */
  logoOnly?: boolean;
};

/** How each sticker looks. A skill that isn't here gets a plain white one. */
const looks: Record<string, Look> = {
  TypeScript: { shape: "tile", colours: ["#2f6fb8", "#fff"] },
  JavaScript: { shape: "round", colours: ["#f7df1e", "#12372f"] },
  Python: { shape: "tile", colours: ["#ffd24a", "#24527a"] },
  Go: { shape: "round", colours: ["#007d9c", "#fff"], logoOnly: true },
  Java: { shape: "tile", colours: ["#fff", "#b5381f"] },
  Ruby: { shape: "hexagon", colours: ["#c4302a", "#fff"] },
  Elixir: { shape: "round", colours: ["#5a2f73", "#fff"] },
  C: { shape: "hexagon", colours: ["#a9c6f5", "#1d3a7a"], logoOnly: true },
  "C++": { shape: "hexagon", colours: ["#00599c", "#fff"] },
  SQL: { shape: "word", colours: ["#8fd6a8", "#12372f"] },
  Haskell: { shape: "tile", colours: ["#5e5086", "#fff"] },
  Rust: { shape: "round", colours: ["#ff9a73", "#3a1508"] },
  React: { shape: "round", colours: ["#20232a", "#61dafb"] },
  "Next.js": { shape: "pill", colours: ["#111", "#fff"] },
  "Node.js": { shape: "hexagon", colours: ["#2f7a2d", "#fff"] },
  "Ruby on Rails": { shape: "pill", colours: ["#c40d0d", "#fff"] },
  Phoenix: { shape: "tile", colours: ["#ffe3d3", "#c23a00"] },
  "Tailwind CSS": { shape: "pill", colours: ["#0f2438", "#4cc6f7"] },
  GraphQL: { shape: "hexagon", colours: ["#c9008a", "#fff"] },
  PostgreSQL: { shape: "tile", colours: ["#336791", "#fff"] },
  MySQL: { shape: "round", colours: ["#ffb84d", "#0b4358"], logoOnly: true },
  Redis: { shape: "pill", colours: ["#c6302b", "#fff"] },
  Kafka: { shape: "round", colours: ["#fff", "#231f20"] },
  OpenSearch: { shape: "pill", colours: ["#005eb8", "#fff"] },
  Elasticsearch: { shape: "pill", colours: ["#fec514", "#12372f"] },
  Turbopuffer: { shape: "word", colours: ["#ff9fb0", "#12372f"] },
  AWS: { shape: "tile", colours: ["#232f3e", "#ff9d1c"], logoOnly: true },
  GCP: { shape: "pill", colours: ["#fff", "#1a5fd0"] },
  Kubernetes: { shape: "hexagon", colours: ["#2f64d6", "#fff"] },
  Docker: { shape: "tile", colours: ["#1d63ed", "#fff"] },
  Git: { shape: "hexagon", colours: ["#d13a1e", "#fff"] },
  Jenkins: { shape: "round", colours: ["#f6ecd6", "#8b2e22"] },
  Linux: { shape: "tile", colours: ["#ffd24a", "#12372f"] },
  QNX: { shape: "word", colours: ["#1f3f7a", "#fff"] },
  Grafana: { shape: "round", colours: ["#ff8a3c", "#3a1508"] },
  OpenTelemetry: { shape: "pill", colours: ["#425cc7", "#fff"] },
  Langfuse: { shape: "word", colours: ["#fff", "#12372f"] },
  Stripe: { shape: "pill", colours: ["#5b52f0", "#fff"] },
};
const plain: Look = { shape: "pill", colours: ["#fff", "#12372f"] };

/** Stuck on by hand, so none of them are quite straight. */
const tilts = [-7, 4, -3, 8, -5, 6, -9, 3, 7, -4, 5];
const nudges = [-5, 8, -9, 4, 10, -7, 2, -10, 6];

type Motion = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  frame: number;
  held?: { px: number; py: number; at: number };
};

/** The parts of each thing that show around the stickers. */
const parts: Record<Luggage, ReactNode> = {
  laptop: <span className={styles.base} />,
  skincare: (
    <>
      <svg className={styles.bottles} viewBox="0 0 320 110">
        <g transform="rotate(-9 60 110)">
          <path fill="#12372f" d="M48 0h16v28H48z" />
          <path fill="#ffd24a" d="M40 26h32v16H40z" />
          <path fill="#b5672a" d="M34 42h44c6 0 10 4 10 10v68H24V52c0-6 4-10 10-10z" />
          <path fill="#fff" d="M24 66h64v30H24z" />
        </g>
        <path fill="#8b9aa3" d="M118 14h36v8h-14v14h-10V22h-12z" />
        <path fill="#8fd6a8" d="M114 36h42c7 0 12 5 12 12v70h-66V48c0-7 5-12 12-12z" />
        <path fill="#fff" d="M112 60h46v26h-46z" />
        <g transform="rotate(7 220 110)">
          <path fill="#fff" d="M188 14h62l-8 106h-46z" />
          <path fill="#dcecf7" d="M188 14h62l-1 11h-60z" />
          <path fill="#4fb4e0" d="M192 48h54l-3 34h-48z" />
        </g>
        <g transform="rotate(20 280 110)">
          <path fill="#ff6d3a" d="M276 34h10v90h-10z" />
          <path fill="#fff" d="M264 8h12v30h-12z" />
          <path fill="#ff6d3a" d="M276 6h10v34h-10z" />
        </g>
      </svg>
      <span className={styles.zip} />
    </>
  ),
  passport: (
    <>
      <svg className={styles.emblem} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="44" />
        <ellipse cx="50" cy="50" rx="19" ry="44" />
        <path d="M6 50h88M13 27h74M13 73h74" />
      </svg>
      <span className={styles.cover}>Passport</span>
    </>
  ),
  backpack: (
    <>
      <span className={styles.loop} />
      <span className={styles.bedroll} />
      <span className={styles.sides} />
    </>
  ),
};

type Group = { topic: string; on: Luggage; words: string[] };

/** One category, stuck on one thing. Its stickers can't leave it. */
function Stuck({
  group,
  first,
  onMove,
}: {
  group: Group;
  /** How many stickers came before, so tilts don't repeat between things. */
  first: number;
  onMove: () => void;
}) {
  const surface = useRef<HTMLUListElement>(null);
  const motions = useRef(new Map<HTMLElement, Motion>());
  const top = useRef(1);
  const [phase, setPhase] = useState<"still" | "waiting" | "sticking">("still");

  // Below the fold, hold the stickers back and slap them on when seen.
  useEffect(() => {
    const el = surface.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setPhase((now) => (now === "waiting" ? "sticking" : now));
          seen.disconnect();
        } else setPhase("waiting");
      },
      { threshold: 0.2 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  useEffect(() => {
    const all = motions.current;
    return () => all.forEach((m) => cancelAnimationFrame(m.frame));
  }, []);

  const motionOf = (el: HTMLElement) => {
    let m = motions.current.get(el);
    if (!m) {
      m = { x: 0, y: 0, vx: 0, vy: 0, frame: 0 };
      motions.current.set(el, m);
    }
    return m;
  };

  /** Moves a sticker, bouncing it off the edges of what it's stuck on. */
  const place = (el: HTMLElement, m: Motion) => {
    const box = el.offsetParent;
    if (!box) return;
    const left = -el.offsetLeft;
    const above = -el.offsetTop;
    const right = left + box.clientWidth - el.offsetWidth;
    const below = above + box.clientHeight - el.offsetHeight;
    if (m.x < left || m.x > right) m.vx *= -0.6;
    if (m.y < above || m.y > below) m.vy *= -0.6;
    m.x = Math.min(right, Math.max(left, m.x));
    m.y = Math.min(below, Math.max(above, m.y));
    el.style.translate = `${m.x}px ${m.y}px`;
  };

  const grab = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    const el = e.currentTarget;
    const m = motionOf(el);
    cancelAnimationFrame(m.frame);
    el.setPointerCapture(e.pointerId);
    el.style.transition = "none";
    el.style.zIndex = String(++top.current);
    el.dataset.held = "";
    m.vx = m.vy = 0;
    m.held = { px: e.clientX, py: e.clientY, at: e.timeStamp };
  };

  const drag = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const m = motionOf(el);
    if (!m.held) return;
    const dx = e.clientX - m.held.px;
    const dy = e.clientY - m.held.py;
    const dt = Math.max(8, e.timeStamp - m.held.at) / 1000;
    m.vx = m.vx * 0.5 + (dx / dt) * 0.5;
    m.vy = m.vy * 0.5 + (dy / dt) * 0.5;
    m.x += dx;
    m.y += dy;
    m.held = { px: e.clientX, py: e.clientY, at: e.timeStamp };
    place(el, m);
    onMove();
  };

  const drop = (e: PointerEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const m = motionOf(el);
    if (!m.held) return;
    const still = e.timeStamp - m.held.at > 90;
    m.held = undefined;
    delete el.dataset.held;
    if (still || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Let go while moving and it slides.
    let last = performance.now();
    const slide = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      const drag = Math.exp(-dt * 4.5);
      m.vx *= drag;
      m.vy *= drag;
      place(el, m);
      if (Math.hypot(m.vx, m.vy) > 12) m.frame = requestAnimationFrame(slide);
    };
    m.frame = requestAnimationFrame(slide);
  };

  const hands = {
    onPointerDown: grab,
    onPointerMove: drag,
    onPointerUp: drop,
    onPointerCancel: drop,
  };

  const stuckOn = (i: number) =>
    ({
      "--i": i,
      "--tilt": `${tilts[(first + i) % tilts.length]}deg`,
      "--nudge": `${nudges[(first + i) % nudges.length]}px`,
    }) as CSSProperties;

  return (
    <div className={styles.group}>
      <h3>{group.topic}</h3>
      <div className={styles.thing} data-thing={group.on}>
        <div className={styles.parts} aria-hidden="true">
          {parts[group.on]}
        </div>
        <ul className={styles.surface} ref={surface} data-phase={phase}>
          {group.words.map((name, i) => {
            const { shape, colours, logoOnly } = looks[name] ?? plain;
            return (
              <li
                key={name}
                className={styles.sticker}
                data-shape={shape}
                data-logo-only={logoOnly}
                style={
                  {
                    ...stuckOn(i),
                    "--back": colours[0],
                    "--front": colours[1],
                  } as CSSProperties
                }
                {...hands}
              >
                <span className={styles.paper}>
                  <span className={styles.face}>
                    {logos[name] && (
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d={logos[name]} />
                      </svg>
                    )}
                    <span className={logoOnly ? "visually-hidden" : undefined}>
                      {name}
                    </span>
                  </span>
                </span>
              </li>
            );
          })}
          {/* It's the goose's backpack. */}
          {group.on === "backpack" && (
            <li
              className={`${styles.sticker} ${styles.goose}`}
              data-shape="round"
              style={stuckOn(group.words.length)}
              aria-hidden="true"
              {...hands}
            >
              <span className={styles.paper}>
                <span className={styles.face}>
                  <FlyingGoose />
                </span>
              </span>
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}

/** Skills as stickers, with each category on its own piece of luggage. */
export function Stickers({ groups }: { groups: Group[] }) {
  const [moved, setMoved] = useState(false);
  // A new round remounts everything, which puts every sticker back.
  const [round, setRound] = useState(0);

  return (
    <>
      <div className={styles.groups}>
        {groups.map((group, g) => (
          <Stuck
            key={`${group.topic} ${round}`}
            group={group}
            first={groups.slice(0, g).reduce((n, { words }) => n + words.length, 0)}
            onMove={() => setMoved(true)}
          />
        ))}
      </div>
      <div className={styles.foot}>
        <p>Go on, drag the stickers around.</p>
        {moved && (
          <button
            type="button"
            onClick={() => {
              setRound(round + 1);
              setMoved(false);
            }}
          >
            Put them back
          </button>
        )}
      </div>
    </>
  );
}
