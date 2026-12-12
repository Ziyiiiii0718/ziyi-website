import { profile } from "@/lib/profile";
import Globe from "@/components/Globe";
import RecipeCards from "@/components/RecipeCards";
import Mochi, { OpenMochiButton } from "@/components/Mochi";
import PawTrail from "@/components/PawTrail";
import Reveal from "@/components/Reveal";
import { Arrow, CodeIcon, Croissant, Heart, Paw, Plane } from "@/components/Icons";

const MARQUEE = ["baking", "traveling", "tiny animals", "code", "statistics"];

/** Groups places by country, keeping the order they appear in profile.ts. */
function byCountry(places: typeof profile.places) {
  const groups = new Map<string, string[]>();
  for (const pl of places) groups.set(pl.country, [...(groups.get(pl.country) ?? []), pl.city]);
  return [...groups.entries()];
}

function Eyebrow({ n, children }: { n: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <Paw size={16} /> {n} · {children}
    </p>
  );
}

/** A row of paw prints walking across the page between sections. */
function PawWalk({ flip = false }: { flip?: boolean }) {
  return (
    <div className={`paw-walk ${flip ? "flip" : ""}`} aria-hidden="true">
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} style={{ animationDelay: `${i * 0.18}s` }}>
          <Paw size={20} />
        </span>
      ))}
    </div>
  );
}

export default function Home() {
  const p = profile;
  const words = [...p.rotatingWords, p.rotatingWords[0]];
  const countries = byCountry(p.places);

  return (
    <>
      <PawTrail />

      <nav className="nav">
        <div className="wrap nav-inner">
          <a href="#top" className="logo">
            ziyi<Paw size={16} className="logo-paw" />
          </a>
          <div className="nav-links">
            <a href="#travel">Travel</a>
            <a href="#baking">Baking</a>
            <a href="#friends">Tiny friends</a>
            <a href="#projects">Projects</a>
          </div>
          <OpenMochiButton className="btn btn-ghost">Ask my AI cat</OpenMochiButton>
        </div>
      </nav>

      <main id="top">
        {/* ---------- Hero ---------- */}
        <header className="wrap hero">
          <div className="hero-text">
            <p className="eyebrow">{p.eyebrow}</p>
            <h1>
              Hi, I&apos;m {p.name}.
              <br />I{" "}
              <span className="ticker" aria-label={p.rotatingWords.join(" ")}>
                <span className="ticker-track" style={{ ["--n" as string]: p.rotatingWords.length }}>
                  {words.map((w, i) => (
                    <span key={i} aria-hidden="true">
                      {w}
                    </span>
                  ))}
                </span>
              </span>
            </h1>
            <p className="lead">{p.intro}</p>
            <div className="hero-actions">
              <OpenMochiButton className="btn btn-main">Chat with Mochi, my AI cat</OpenMochiButton>
              <a href="#projects" className="btn btn-ghost">
                See my work
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="blob">
              {p.photo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={p.photo} alt={`Photo of ${p.name}`} />
              ) : (
                <span className="blob-empty">
                  <Paw size={56} />
                  <small>your photo here</small>
                </span>
              )}
            </div>
            <div className="orbit" aria-hidden="true">
              <span className="sticker s1"><Croissant size={28} /></span>
              <span className="sticker s2"><Plane size={26} /></span>
              <span className="sticker s3"><Paw size={26} /></span>
              <span className="sticker s4"><CodeIcon size={26} /></span>
            </div>
            <Heart size={22} className="float-heart" />
          </div>
        </header>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((w, i) => (
              <span key={i}>
                {w} <Paw size={20} className="marquee-paw" />
              </span>
            ))}
          </div>
        </div>

        {/* ---------- Travel ---------- */}
        <section id="travel" className="wrap travel">
          <Reveal className="travel-text">
            <Eyebrow n="01">Travel</Eyebrow>
            <h2>
              Places I&apos;ve left
              <br />
              paw prints in.
            </h2>
            <p className="travel-count">
              <strong>{p.places.length}</strong> cities <Paw size={14} /> <strong>{countries.length}</strong> countries &amp; regions
            </p>
            <p className="muted">Drag the globe to spin it. Every paw is a city I&apos;ve been to.</p>
            <ol className="journal">
              {countries.map(([country, cities]) => (
                <li key={country}>
                  <span className="journal-city">{country}</span>
                  <span className="journal-dots" aria-hidden="true" />
                  <span className="journal-note">{cities.length === 1 && cities[0] === country ? "" : cities.join(" · ")}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="travel-globe" delay={150}>
            <Globe places={p.places} />
            <p className="globe-hint">drag to spin</p>
          </Reveal>
        </section>

        <PawWalk />

        {/* ---------- Baking ---------- */}
        <section id="baking" className="wrap section">
          <Reveal className="section-head">
            <div>
              <Eyebrow n="02">Baking</Eyebrow>
              <h2>From my recipe box.</h2>
            </div>
            <p className="muted">Hover or tap a card to flip it. (Mochi can tell you which one to bake tonight.)</p>
          </Reveal>
          <Reveal delay={100}>
            <RecipeCards recipes={p.recipes} />
          </Reveal>
        </section>

        <PawWalk flip />

        {/* ---------- Tiny friends ---------- */}
        <section id="friends" className="wrap section">
          <Reveal className="section-head">
            <div>
              <Eyebrow n="03">Tiny friends</Eyebrow>
              <h2>Every animal I&apos;ve said hi to.</h2>
            </div>
          </Reveal>
          <div className="polaroids">
            {p.friends.map((f, i) => (
              <Reveal key={i} delay={i * 90} className="polaroid-wrap">
                <figure className="polaroid" style={{ ["--tilt" as string]: `${[-4, 3, -2, 5][i % 4]}deg` }}>
                  <div className="polaroid-photo">
                    {f.photo ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={f.photo} alt={f.name} />
                    ) : (
                      <Paw size={40} />
                    )}
                  </div>
                  <figcaption>
                    <strong>{f.name}</strong>
                    <span>{f.caption}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </section>

        {/* ---------- Projects ---------- */}
        <section id="projects" className="wrap section">
          <Reveal className="section-head">
            <div>
              <Eyebrow n="04">Projects</Eyebrow>
              <h2>Things I&apos;ve built.</h2>
            </div>
          </Reveal>
          <div className="projects">
            {p.projects.map((pr, i) => (
              <Reveal key={pr.name} delay={i * 80}>
                <article className="project">
                  <span className="project-num">0{i + 1}</span>
                  <div className="project-body">
                    <h3>
                      {pr.name}
                      {pr.status && <span className="project-status">{pr.status}</span>}
                    </h3>
                    <p>{pr.blurb}</p>
                    <p className="project-tech">{pr.tech}</p>
                  </div>
                  <div className="project-links">
                    {pr.live && (
                      <a href={pr.live} target="_blank" rel="noreferrer">
                        Live <Arrow size={16} />
                      </a>
                    )}
                    {pr.code && (
                      <a href={pr.code} target="_blank" rel="noreferrer">
                        Code <Arrow size={16} />
                      </a>
                    )}
                  </div>
                  <Paw size={22} className="project-paw" />
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="experience">
            <h3 className="experience-title">Experience</h3>
            {p.experience.map((e) => (
              <p key={e.role}>
                <strong>{e.role}</strong> — {e.detail}
              </p>
            ))}
          </Reveal>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footer-inner">
          <Reveal>
            <h2>
              Let&apos;s bake something
              <br />
              <span className="accent">together.</span>
            </h2>
          </Reveal>
          <div className="footer-links">
            <a href={p.links.github} target="_blank" rel="noreferrer">GitHub</a>
            {p.links.email && <a href={`mailto:${p.links.email}`}>Email</a>}
            {p.links.linkedin && <a href={p.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {p.links.resume && <a href={p.links.resume}>Resume</a>}
          </div>
        </div>
        <p className="wrap footer-small">
          Made with <Paw size={12} /> by {p.fullName}
        </p>
      </footer>

      <Mochi />
    </>
  );
}
