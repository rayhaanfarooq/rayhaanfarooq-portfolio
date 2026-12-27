import {
  Bee,
  Butterfly,
  Parrot,
  SleepingFox,
  Stork,
} from "@/components/Animals";
import { CarryOn } from "@/components/CarryOn";
import { Header, Wordmark } from "@/components/Chrome";
import { EmailIcon, GitHubIcon, LinkedInIcon } from "@/components/ContactIcons";
import { FlightPlan } from "@/components/FlightPlan";
import { FlyingGoose, SleepingGoose } from "@/components/Goose";
import { Passport } from "@/components/Passport";
import { PauseOffscreen } from "@/components/PauseOffscreen";
import { Pitch } from "@/components/Pitch";
import { Planet } from "@/components/Planet";
import { PostcardArt } from "@/components/PostcardArt";
import { Stickers } from "@/components/Stickers";
import {
  agentic,
  building,
  education,
  exploring,
  me,
  outings,
  projects,
  skills,
  sponsorship,
  stops,
  type Project,
  type Stop,
} from "@/content/site";
import { getBlogPosts } from "@/data/blog";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import styles from "./page.module.css";

/** Who flies where in the V: [% across, % down]. The leader is last. */
const flock = [
  { Flier: Butterfly, x: 0, y: 0 },
  { Flier: Stork, x: 21, y: 15 },
  { Flier: FlyingGoose, x: 42, y: 31 },
  { Flier: Bee, x: 6, y: 88 },
  { Flier: Parrot, x: 27, y: 70 },
  { Flier: FlyingGoose, x: 64, y: 49 },
];

function Camp() {
  return (
    <svg className={styles.tent} viewBox="0 0 300 190" aria-hidden="true">
      <path fill="#ff6d3a" d="M10 190L130 14l120 176z" />
      <path fill="#d94c1d" d="M130 14l50-6 110 182h-40z" />
      <path fill="#ffd24a" d="M84 190l46-120 46 120z" />
      <path fill="#ffe89f" d="M108 190l22-76 22 76z" />
      <path
        stroke="#ffd24a"
        strokeWidth="5"
        strokeLinecap="round"
        d="M130 14l-8-12M130 14l10-12"
      />
    </svg>
  );
}

/** Scattered by hand, clear of the text. */
function Stars() {
  return (
    <svg className={styles.stars} viewBox="0 0 700 420" aria-hidden="true">
      <path d="M60 52h.01M214 30h.01M368 96h.01M452 44h.01M684 128h.01M664 58h.01M318 178h.01M520 196h.01M640 236h.01M236 118h.01M128 96h.01M420 250h.01" />
      <path
        className={styles.bigStars}
        d="M296 60h.01M548 62h.01M470 142h.01M612 178h.01M380 206h.01M168 44h.01"
      />
      <path
        className={styles.moon}
        d="M664 118a44 44 0 1 1-40-62 36 36 0 0 0 40 62z"
        transform="translate(-60 20)"
      />
    </svg>
  );
}

/** Turns **this** into bold, so the numbers stand out when skimming. */
function Bold({ text }: { text: string }) {
  return (
    <>
      {text
        .split("**")
        .map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
    </>
  );
}

function StopRow({ stop }: { stop: Stop }) {
  return (
    <div className={styles.stop}>
      <div className={styles.tag} data-tint={stop.tint}>
        <span className={styles.code}>{stop.code}</span>
        <span className={styles.city}>{stop.city}</span>
      </div>
      <div className={styles.job}>
        <Image src={stop.logo} alt="" width={64} height={64} />
        <div>
          <h3>{stop.company}</h3>
          <p>{stop.role}</p>
          <p className={styles.dates}>{stop.dates}</p>
        </div>
      </div>
      {stop.points.length > 0 && (
        <div className={styles.did}>
          <ul>
            {stop.points.map((point) => (
              <li key={point}>
                <Bold text={point} />
              </li>
            ))}
          </ul>
          {stop.post && (
            <Link href={`/blog/${stop.post.slug}`}>{stop.post.label}</Link>
          )}
        </div>
      )}
    </div>
  );
}

function projectLinks(project: Project) {
  return project.links ?? (project.link ? [project.link] : []);
}

function ProjectLinks({ project }: { project: Project }) {
  const links = projectLinks(project);
  if (links.length === 0) return null;

  return (
    <div className={styles.cardLinks}>
      {links.map((link) => (
        <Link className={styles.cardLink} href={link.href} key={link.href}>
          {link.label}
          <span className="visually-hidden">: {project.title}</span>
        </Link>
      ))}
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  return (
    <li className={styles.card}>
      <PostcardArt name={project.art} className={styles.picture} />
      <div className={styles.message}>
        <h4>{project.title}</h4>
        <p className={styles.date}>{project.date}</p>
        <p>{project.text}</p>
        <p className={styles.tech}>{project.tech}</p>
        <ProjectLinks project={project} />
      </div>
    </li>
  );
}

function FeaturedProject({ project }: { project: Project }) {
  return (
    <article className={styles.featured}>
      <PostcardArt name={project.art} className={styles.featuredPicture} />
      <div className={styles.featuredCopy}>
        <p className={styles.featuredKicker}>Main project</p>
        <h3>{project.title}</h3>
        <p className={styles.date}>{project.date}</p>
        <p>{project.text}</p>
        <p className={styles.tech}>{project.tech}</p>
        <ProjectLinks project={project} />
      </div>
    </article>
  );
}

export default async function Home() {
  const posts = await getBlogPosts();

  return (
    <>
      <PauseOffscreen />
      <main>
        <div className={styles.hero}>
          <Header />
          <div className={`wrap ${styles.heroGrid}`}>
            <div className={styles.copy}>
              <h1 className={styles.title}>
                Most AI gets stuck at the terminal.{" "}
                <span>
                  I make sure it <span className="visually-hidden">ships.</span>
                  {/* A dotless i, with the rocket as its dot. */}
                  <span className={styles.ships} aria-hidden="true">
                    sh
                    <span className={styles.rocketI}>
                      ı<span className={styles.rocket}>🚀</span>
                    </span>
                    ps.
                  </span>
                </span>
              </h1>
              <p className={styles.lede}>
                I’m Rayhaan, a computer science student at Carleton and an
                incoming{" "}
                <strong>
                  Software Engineer Intern on the Generative AI Team at Loblaw
                  Digital
                </strong>
                . Previously, I built AI agents and internal tools at
                Fullscript, Shopify and Ross Video. Right now I’m building{" "}
                <strong>Local Inference</strong>, a one-click way to run
                open-weight models on your own GPU.
              </p>
              <div className={styles.building}>
                <span className={styles.buildingKicker}>{building.kicker}</span>
                <strong>{building.name}</strong>
                <span>{building.text}</span>
                <span className={styles.buildingLinks}>
                  {building.links.map((link) => (
                    <a href={link.href} key={link.href}>
                      {link.label}
                    </a>
                  ))}
                </span>
              </div>
              <div className={styles.heroActions}>
                <a className="button" href="#projects">
                  See Local Inference
                </a>
                <a className={`button ${styles.outlined}`} href="#work">
                  See my work
                </a>
              </div>
              <ul className={styles.links}>
                <li>
                  <a href={me.linkedin}>
                    <LinkedInIcon />
                    <span>LinkedIn</span>
                  </a>
                </li>
                <li>
                  <a href={me.github}>
                    <GitHubIcon />
                    <span>GitHub</span>
                  </a>
                </li>
                <li>
                  <a href={`mailto:${me.email}`}>
                    <EmailIcon />
                    <span>Email</span>
                  </a>
                </li>
              </ul>
            </div>
            <figure className={styles.badge}>
              <Image
                src="/me.jpg"
                alt="Rayhaan with his arms crossed, wearing glasses and a paper hat in a doughnut shop."
                width={640}
                height={800}
                sizes="(min-width: 1000px) 260px, 150px"
                priority
              />
              <figcaption>
                Software Engineer Intern{" "}
                <span>@ Loblaw Digital Generative AI Team</span>
              </figcaption>
            </figure>
          </div>
          <div className={styles.planet}>
            <Planet />
          </div>
        </div>

        <section className={styles.work} id="work">
          <div className="wrap">
            <h2>Work</h2>
            <ol className={styles.stops}>
              {stops.map((stop) => (
                <li key={stop.company}>
                  <StopRow stop={stop} />
                </li>
              ))}
            </ol>
            <h2 className={styles.educationTitle}>Education</h2>
            <div className={styles.stops}>
              <StopRow stop={education} />
            </div>
          </div>
        </section>

        <section className={styles.agentic} id="agentic-coding">
          <div className="wrap">
            <h2>Agentic coding</h2>
            <div className={styles.agenticIntro}>
              <p>{agentic.intro}</p>
              <p>
                <Bold text={agentic.tools} />
              </p>
            </div>
            <FlightPlan steps={agentic.steps} />
            <div className={styles.habits}>
              {agentic.habits.map(({ name, text }) => (
                <div key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              ))}
              <Link className="button" href={`/blog/${agentic.post.slug}`}>
                {agentic.post.label}
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.projects} id="projects">
          <div className="wrap">
            <h2>Projects</h2>
            {projects
              .filter((project) => project.featured)
              .map((project) => (
                <FeaturedProject key={project.title} project={project} />
              ))}
            <h3 className={styles.cardsTitle}>Highlights</h3>
            <ul className={`${styles.cards} ${styles.highlights}`}>
              {projects
                .filter((project) => project.highlight && !project.featured)
                .map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
            </ul>
            <h3 className={styles.cardsTitle}>More projects</h3>
            <ul className={styles.cards}>
              {projects
                .filter((project) => !project.highlight && !project.featured)
                .map((project) => (
                  <ProjectCard key={project.title} project={project} />
                ))}
            </ul>
            <div className={styles.blank}>
              <div>
                <h3>This one’s blank</h3>
                <p>
                  Have something you’d like built? Write to me at{" "}
                  <a href={`mailto:${me.email}`}>{me.email}</a>
                </p>
              </div>
              <div className={styles.stamp}>
                <Parrot />
              </div>
            </div>
          </div>
        </section>

        <section className={styles.skills}>
          <div className="wrap">
            <h2>Skills</h2>
            <Stickers groups={skills} />
          </div>
        </section>

        <section className={styles.resume} id="resume">
          <div className={`wrap ${styles.resumeGrid}`}>
            <div>
              <h2>Résumé</h2>
              <p>
                All of it on one page. Read it here, or take a copy with you.
              </p>
              <div className={styles.resumeLinks}>
                <a className="button" href={me.resume} download>
                  Download
                </a>
                <a
                  className={`button ${styles.outlined}`}
                  href={me.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open full size
                </a>
              </div>
            </div>
            <iframe
              className={styles.pdf}
              src={`${me.resume}#toolbar=0&navpanes=0&view=FitH`}
              title="Rayhaan Farooq’s résumé"
              loading="lazy"
            />
          </div>
        </section>

        <section className={styles.flockSection} id="hackathons">
          <div className="wrap">
            <div className={styles.flockTop}>
              <div>
                <h2>Running hackathons</h2>
                <p className={styles.flockRole}>
                  {sponsorship.role}
                  <span>{sponsorship.dates}</span>
                </p>
                <p className={styles.flockText}>
                  Nobody flies alone, and no hackathon runs without sponsors.
                  For two years I found them for{" "}
                  <a href={sponsorship.events.cuHacking}>cuHacking</a> and{" "}
                  <a href={sponsorship.events.hackTheHill}>Hack the Hill</a>,
                  two of Ottawa’s largest hackathons. I also led the team and
                  helped run the events from start to finish.
                </p>
              </div>
              <Pitch numbers={sponsorship.numbers} />
            </div>

            <ul className={styles.pitchWork}>
              {sponsorship.work.map(({ name, text }) => (
                <li key={name}>
                  <h3>{name}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ul>
            <p className={styles.lesson}>{sponsorship.lesson}</p>

            <div className={styles.entered}>
              <div>
                <h3 className={styles.outingsTitle}>
                  Hackathons and competitions I’ve entered
                </h3>
                <div className={styles.flock} aria-hidden="true">
                  {flock.map(({ Flier, x, y }, i) => (
                    <div
                      key={i}
                      style={
                        {
                          left: `${x}%`,
                          top: `${y}%`,
                          "--beat": `${-0.23 * i}s`,
                        } as CSSProperties
                      }
                    >
                      <Flier />
                    </div>
                  ))}
                </div>
              </div>
              <ul className={styles.outings}>
                {outings.map((outing) => (
                  <li key={outing.name}>
                    <span className={styles.outingName}>
                      {outing.href ? (
                        <a href={outing.href}>{outing.name}</a>
                      ) : (
                        outing.name
                      )}
                    </span>
                    <span className={styles.outingDate}>{outing.date}</span>
                    <span className={styles.outingText}>{outing.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.journal}>
          <div className="wrap">
            <h2>Blog</h2>
            <ul className={styles.posts}>
              {posts.map((post) => (
                <li key={post.slug}>
                  <Link href={`/blog/${post.slug}`}>
                    <h3>{post.metadata.title}</h3>
                    <time dateTime={post.metadata.publishedAt}>
                      {formatDate(post.metadata.publishedAt)}
                    </time>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.about} id="about">
          <div className="wrap">
            <h2>About me</h2>
            <div className={styles.aboutRow}>
              <div className={styles.aboutText}>
                <h3>Where I’ve been</h3>
                <p>
                  I travel whenever I can. So far that’s{" "}
                  <strong>nine countries</strong> outside Canada, and I’m not
                  done.
                </p>
                <figure className={styles.photo}>
                  <Image
                    src="/hero.jpg"
                    alt="Rayhaan giving two thumbs up on a wooded cliff above clear blue-green water, a sun hat hanging on his back."
                    width={3888}
                    height={2592}
                    sizes="(min-width: 1000px) 420px, 90vw"
                  />
                </figure>
              </div>
              <Passport />
            </div>

            <div className={styles.aboutRow}>
              <div className={styles.aboutText}>
                <h3>What I’m into</h3>
                <p>
                  I love <strong>video games</strong>,{" "}
                  <strong>working out</strong> and <strong>perfume</strong>. I’m
                  also big on skincare, hiking and finding out how different two
                  jars of honey can taste.
                </p>
                <p>None of it stays home when I travel, so help me pack.</p>
              </div>
              <CarryOn />
            </div>

            <h3 className={styles.nextTitle}>Where I’m heading next</h3>
            <ul className={styles.passes}>
              {exploring.map(({ code, name, text }) => (
                <li key={code}>
                  <div className={styles.pass}>
                    <h4>{name}</h4>
                    <p>{text}</p>
                  </div>
                  <div className={styles.stub} aria-hidden="true">
                    <span>{code}</span>
                    <svg viewBox="0 0 120 40">
                      <path d="M4 8v24M10 8v24M17 8v24M22 8v24M31 8v24M36 8v24M45 8v24M52 8v24M57 8v24M66 8v24M72 8v24M80 8v24M85 8v24M94 8v24M101 8v24M106 8v24M115 8v24" />
                    </svg>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className={styles.night} id="contact">
        <Stars />
        <div className={`wrap ${styles.nightText}`}>
          <h2>Where to next?</h2>
          <p>
            I’m always up for a good team, a hard problem, or a recommendation
            for where to fly.
          </p>
          <a className={styles.email} href={`mailto:${me.email}`}>
            {me.email}
          </a>
          <ul className={styles.links}>
            <li>
              <a href={me.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href={me.github}>GitHub</a>
            </li>
            <li>
              <a href={me.resume}>Résumé</a>
            </li>
          </ul>
        </div>
        <div className={styles.camp} aria-hidden="true">
          <Camp />
          <SleepingFox className={styles.sleeper} />
          <SleepingGoose className={styles.sleeper} />
        </div>
        <div className={styles.ground}>
          <div className={`wrap ${styles.groundBar}`}>
            <Wordmark />
          </div>
        </div>
      </footer>
    </>
  );
}
