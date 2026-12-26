import { Bee, Stork } from "@/components/Animals";
import { FlyingGoose } from "@/components/Goose";
import { toolIcons } from "@/components/ToolIcons";
import type { agentic } from "@/content/site";
import type { CSSProperties } from "react";
import styles from "./FlightPlan.module.css";

/** Where the numbered stops sit along the route, out of 1200. */
const stops = [30, 330, 630, 930];

/** Who flies each lane, and where: [% across, % down]. */
const lanes = [
  { Flier: Stork, x: 65, y: 16 },
  { Flier: FlyingGoose, x: 63, y: 49 },
  { Flier: Bee, x: 65, y: 82 },
];

/**
 * The four steps as one flight: the coding tools orbit the start, it loops while the plan goes back and forth,
 * splits into three lanes for the agents, and joins up again for review.
 */
export function FlightPlan({ steps }: { steps: typeof agentic.steps }) {
  return (
    <div>
      <div className={styles.route} aria-hidden="true">
        <svg viewBox="0 0 1200 300">
          <radialGradient id="sphere" cx="0.35" cy="0.3" r="0.8">
            <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
            <stop offset="0.55" stopColor="#fff" stopOpacity="0.35" />
            <stop offset="1" stopColor="#3fa86b" stopOpacity="0.45" />
          </radialGradient>
          <circle className={styles.sphere} cx="30" cy="150" r="66" fill="url(#sphere)" />
          <path
            className={styles.line}
            d="M30 150H120C250 150 284 104 278 68C272 22 154 22 148 68C142 104 176 150 300 150H930M630 150C700 150 690 50 760 50H800C870 50 860 150 930 150M630 150C700 150 690 250 760 250H800C870 250 860 150 930 150M930 150H1118"
          />
          <path className={styles.pole} d="M1130 176V84" />
          <path className={styles.flag} d="M1130 84h58l-14 20 14 20h-58z" />
          {stops.map((x, i) => (
            <g key={x} data-me={steps[i].me} className={styles.stop}>
              <circle cx={x} cy="150" r="27" />
              <text x={x} y="160">
                {i + 1}
              </text>
            </g>
          ))}
        </svg>
        <div className={styles.orbit}>
          {toolIcons.map((Icon, i) => (
            <div
              key={i}
              className={styles.arm}
              style={{ "--turn": `${45 + i * 90}deg` } as CSSProperties}
            >
              <div className={styles.moon}>
                <Icon />
              </div>
            </div>
          ))}
        </div>
        {lanes.map(({ Flier, x, y }, i) => (
          <div
            key={y}
            className={styles.flier}
            style={
              { left: `${x}%`, top: `${y}%`, "--beat": `${-0.23 * i}s` } as CSSProperties
            }
          >
            <Flier />
          </div>
        ))}
      </div>

      <ol className={styles.steps}>
        {steps.map((step, i) => (
          <li key={step.name}>
            <span className={styles.number} data-me={step.me} aria-hidden="true">
              {i + 1}
            </span>
            <h3>{step.name}</h3>
            <p className={styles.who}>
              {step.me && <span data-me="true">Me</span>}
              {step.model && <span>{step.model}</span>}
            </p>
            <p>{step.text}</p>
            {i === 0 && (
              <div className={styles.tools} aria-hidden="true">
                {toolIcons.map((Icon, n) => (
                  <div key={n}>
                    <Icon />
                  </div>
                ))}
              </div>
            )}
            {!step.me && (
              <div className={styles.trio} aria-hidden="true">
                {lanes.map(({ Flier }, i) => (
                  <div key={i} style={{ "--beat": `${-0.23 * i}s` } as CSSProperties}>
                    <Flier />
                  </div>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
