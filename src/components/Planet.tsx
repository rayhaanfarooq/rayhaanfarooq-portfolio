"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import { WalkingGoose } from "./Goose";
import { Scenery } from "./Scenery";
import styles from "./Planet.module.css";

const WALK = -6; // degrees per second; negative brings the world towards the goose
const STRIDE = 7.5; // degrees of planet covered by one full step cycle

/**
 * The hero's planet. The goose walks on the spot while the world turns under
 * it. Dragging spins the world, and the goose turns to face where it is going.
 */
export function Planet() {
  const root = useRef<HTMLDivElement>(null);
  const world = useRef<SVGSVGElement>(null);
  const walker = useRef<HTMLDivElement>(null);
  const motion = useRef({
    angle: 0,
    speed: 0,
    walking: false,
    dragging: false,
    x: 0,
    movedAt: 0,
  });
  const [walking, setWalking] = useState(true);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) setWalking(false);
  }, []);

  useEffect(() => {
    motion.current.walking = walking;
  }, [walking]);

  useEffect(() => {
    const el = root.current;
    const globe = world.current;
    const goose = walker.current;
    if (!el || !globe || !goose) return;

    const m = motion.current;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      if (!m.dragging) {
        const cruise = m.walking ? WALK : 0;
        m.speed += (cruise - m.speed) * (1 - Math.exp(-dt * 2.2));
        m.angle += m.speed * dt;
      }

      const step = Math.sin((m.angle / STRIDE) * Math.PI * 2);
      globe.style.transform = `rotate(${m.angle.toFixed(3)}deg)`;
      // Set on the goose alone, so the scenery isn't restyled every frame.
      goose.style.setProperty("--step", step.toFixed(3));
      if (Math.abs(m.speed) > 1) {
        goose.style.setProperty("--face", m.speed > 0 ? "-1" : "1");
      }
      frame = requestAnimationFrame(tick);
    };

    // Only turn while someone can see it.
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    seen.observe(el);

    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const grab = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    m.dragging = true;
    m.speed = 0;
    m.x = e.clientX;
    m.movedAt = e.timeStamp;
  };

  const drag = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    if (!m.dragging) return;
    const radius = e.currentTarget.clientWidth / 2;
    const turned = ((e.clientX - m.x) / radius) * (180 / Math.PI);
    const dt = Math.max(0.008, (e.timeStamp - m.movedAt) / 1000);
    m.angle += turned;
    m.speed = m.speed * 0.6 + Math.max(-240, Math.min(240, turned / dt)) * 0.4;
    m.x = e.clientX;
    m.movedAt = e.timeStamp;
  };

  const release = (e: PointerEvent<HTMLDivElement>) => {
    const m = motion.current;
    m.dragging = false;
    // Held still before letting go: no leftover spin.
    if (e.timeStamp - m.movedAt > 90) m.speed = 0;
  };

  return (
    <div className={styles.planet} ref={root}>
      <div
        className={styles.globe}
        aria-hidden="true"
        onPointerDown={grab}
        onPointerMove={drag}
        onPointerUp={release}
        onPointerCancel={release}
      >
        <svg className={styles.world} ref={world} viewBox="-430 -430 860 860">
          <Scenery />
        </svg>
      </div>
      <div className={styles.walker} ref={walker} aria-hidden="true">
        <WalkingGoose />
      </div>
      <button
        type="button"
        className={styles.toggle}
        onClick={() => setWalking(!walking)}
      >
        {walking ? "Take a break" : "Keep walking"}
      </button>
    </div>
  );
}
