import Image from "next/image";
import Ago from "@/components/Ago";
import Carousel from "@/components/Carousel";
import Clock from "@/components/Clock";
import Greeting from "@/components/Greeting";
import PixelWall from "@/components/PixelWall";
import CopyButton from "@/components/CopyButton";
import Reveals from "@/components/Reveals";
import SecretCount from "@/components/SecretCount";
import SkyBanner from "@/components/SkyBanner";
import StackChip from "@/components/StackChip";
import ThemeToggle from "@/components/ThemeToggle";
import { stackInfo } from "@/content/stackInfo";
import { resume, stackCount } from "@/content/resume";
import { getContributions, getLanguages, getLastPush } from "@/lib/github";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const month = (date: string) => MONTHS[Number(date.slice(5, 7)) - 1];
const percent = (share: number) => `${(share * 100).toFixed(1)}%`;

const pad = (n: number) => String(n).padStart(2, "0");

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" width="12" height="12" aria-hidden="true">
      <path d="M4 12 12 4M5.5 4H12v6.5" fill="none" stroke="currentColor" strokeWidth="1.75" />
    </svg>
  );
}

export default async function Home() {
  const project = resume.projects[0];
  const edu = resume.education;
  const [github, linkedin] = resume.links;
  const [graph, languages, lastPush] = await Promise.all([
    getContributions(github.handle),
    getLanguages(github.handle),
    getLastPush(github.handle),
  ]);

  return (
    <div className="page">
      <Reveals />
      <div className="boot" aria-hidden="true">
        <p>mount /dev/{resume.handle}</p>
        <p>checking sectors ...... 3 bad</p>
        <p>recovering {resume.last.toLowerCase()}.resume</p>
        <p className="boot-ok">ok</p>
      </div>

      <header>
        <SkyBanner handle={resume.handle} />

        <div className="who">
          {/* The dog is one picture cut in two along the mouth, so the lower
              jaw can swing open when it barks. Decorative, so no alt text. */}
          <div className="avatar" aria-hidden="true">
            <div className="dog">
              {/* eslint-disable @next/next/no-img-element */}
              <img className="dog-head" src="/dog.png" alt="" width={360} height={360} />
              <img className="dog-jaw" src="/dog.png" alt="" width={360} height={360} />
              {/* eslint-enable @next/next/no-img-element */}
            </div>
          </div>
          <div>
            <h1 className="glitch" data-text={`${resume.first} ${resume.last}`}>
              {resume.first} {resume.last}
            </h1>
            <p className="who-meta">
              <span>{resume.title}</span>
              <span className="pill">
                <i aria-hidden="true" />
                {resume.status}
                <span className="pill-time">
                  <Clock timeZone={resume.timeZone} seconds={false} /> PHT
                </span>
              </span>
            </p>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="intro">
          <Greeting />
          <p>
            I&apos;m <strong>{resume.first}</strong>, also <strong>{resume.handle}</strong>{" "}
            online. I&apos;m a 4th-year IT student at the{" "}
            <span className="tag">{edu.school}</span> who builds{" "}
            <span className="tag">web apps</span> across the whole stack, from the interface down
            to the database.
          </p>
          <p>
            Lately that means C# and ASP.NET, with Rust on the side. My latest project is{" "}
            <a className="tag" href="#project">
              {project.name}
            </a>
            . I&apos;m based in <span className="tag">{resume.location}</span> and open to work.
          </p>
          <div className="actions">
            <a className="btn btn-solid" href={`mailto:${resume.email}`}>
              Say hi <Arrow />
            </a>
            <a className="btn" href={resume.cv} target="_blank" rel="noreferrer">
              Resume <Arrow />
            </a>
            {resume.links.map((l) => (
              <a key={l.label} className="btn" href={l.href} target="_blank" rel="noreferrer">
                {l.label} <Arrow />
              </a>
            ))}
          </div>
        </section>

        <section id="project">
          <h2 className="head">
            projects <span>/ {pad(resume.projects.length)}</span>
          </h2>
          <Carousel label="Projects" titles={resume.projects.map((p) => p.name)}>
            {resume.projects.map((p, i) => (
              <article key={p.name} className="panel project">
                <figure className="project-cover">
                  <div className="cover-bar" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                    <span>{p.host}</span>
                  </div>
                  <div className="cover-shot">
                    <Image
                      src={p.cover}
                      alt={`${p.name}'s landing page`}
                      fill
                      sizes="(max-width: 45rem) 100vw, 26rem"
                      draggable={false}
                      loading={i === 0 ? "eager" : "lazy"}
                      style={{ objectPosition: p.focus }}
                    />
                  </div>
                </figure>
                <div className="project-body">
                  <h3>{p.name}</h3>
                  <p>{p.blurb}</p>
                  <ul className="meta">
                    <li>{p.year}</li>
                    {p.tags.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                    <li>{p.note}</li>
                  </ul>
                  <a className="link" href={p.url} target="_blank" rel="noreferrer">
                    Visit {p.host} <Arrow />
                  </a>
                </div>
              </article>
            ))}
          </Carousel>
        </section>

        {graph && (
          <section id="github">
            <h2 className="head">
              GitHub <span>/ {graph.total} contributions</span>
              <a className="head-side" href={github.href} target="_blank" rel="noreferrer">
                @{github.handle} <Arrow />
              </a>
            </h2>
            <div className="panel graph" data-reveal="slide">
              <p className="graph-top">
                <strong>{github.handle}</strong>
                {lastPush && <Ago iso={lastPush} />}
                <span>{graph.total} in the last year</span>
              </p>
              <div
                className="cells"
                role="img"
                aria-label={`${graph.total} GitHub contributions in the last year`}
              >
                {graph.days.map((d, i) => (
                  <i
                    key={d.date}
                    data-level={d.level}
                    title={`${d.count} on ${d.date}`}
                    style={i === 0 ? { gridRowStart: graph.offset + 1 } : undefined}
                  />
                ))}
              </div>
              <p className="graph-foot">
                <span>{month(graph.days[0].date)}</span>
                <span className="legend" aria-hidden="true">
                  Less
                  {[0, 1, 2, 3, 4].map((l) => (
                    <i key={l} data-level={l} />
                  ))}
                  More
                </span>
                <span>{month(graph.days[graph.days.length - 1].date)}</span>
              </p>
            </div>
          </section>
        )}

        <section id="stack">
          <h2 className="head">
            stack <span>/ {stackCount}</span>
            {languages && <span className="head-side">languages by code on GitHub</span>}
          </h2>
          {languages && (
            <div className="langs" data-reveal="slide">
              <div className="langs-bar" aria-hidden="true">
                {languages.map((l) => (
                  <i key={l.name} style={{ flexGrow: l.share }} />
                ))}
              </div>
              <ul>
                {languages.map((l) => (
                  <li key={l.name}>
                    <i aria-hidden="true" />
                    {l.name} <span>{percent(l.share)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="panel stack">
            {resume.stack.map((g, i) => (
              <div
                key={g.group}
                className="stack-row"
                data-reveal="slide"
                style={{ "--i": i } as React.CSSProperties}
              >
                <h3>{g.group}</h3>
                <ul>
                  {g.items.map((item) => (
                    <StackChip key={item} name={item} {...stackInfo[item]} />
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="record">
          <h2 className="head">education</h2>
          <ul className="rows">
            <li data-reveal="slide">
              <div className="row">
                <span>
                  {edu.degree}, {edu.school}
                </span>
                <span className="row-side">{edu.status}</span>
              </div>
            </li>
          </ul>

          <h2 className="head head-gap">
            certificates <span>/ {pad(resume.certificates.length)}</span>
          </h2>
          <ul className="rows">
            {resume.certificates.map((c, i) => (
              <li key={c.name} data-reveal="slide" style={{ "--i": i } as React.CSSProperties}>
                <a className="row" href={c.file} target="_blank" rel="noreferrer">
                  <span>
                    {c.name} <Arrow />
                  </span>
                  <time className="row-side" dateTime={c.date}>
                    {c.label}
                  </time>
                </a>
              </li>
            ))}
          </ul>
          <p className="note">{resume.certIssuer} certifications. Each one opens its PDF.</p>
        </section>

        <section id="contact">
          <h2 className="head">contact</h2>
          <ul className="rows">
            <li>
              <div className="row">
                <span className="reach">
                  <span className="reach-label">email</span>
                  <a href={`mailto:${resume.email}`}>
                    {resume.email.split("@")[0]}
                    <wbr />@{resume.email.split("@")[1]}
                  </a>
                </span>
                <CopyButton value={resume.email} label="email" />
              </div>
            </li>
            <li>
              <a className="row" href={linkedin.href} target="_blank" rel="noreferrer">
                <span className="reach">
                  <span className="reach-label">{linkedin.label}</span>
                  {linkedin.handle}
                </span>
                <Arrow />
              </a>
            </li>
            <li>
              <a className="row" href={resume.cv} target="_blank" rel="noreferrer">
                <span className="reach">
                  <span className="reach-label">Resume</span>
                  One-page PDF
                </span>
                <Arrow />
              </a>
            </li>
          </ul>
        </section>
      </main>

      <footer>
        <PixelWall />
        <p>
          <Clock timeZone={resume.timeZone} seconds={false} /> in Davao City
        </p>
        <SecretCount />
        <p>© 2026 {resume.name}</p>
      </footer>
    </div>
  );
}
