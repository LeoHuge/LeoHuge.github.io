import { Link } from "react-router-dom";
import { grants, honors, newsColumns, papers, path, profile, research, service, ui } from "../data/site.js";
import { useI18n } from "../language.jsx";
import TrackPapers from "../components/TrackPapers.jsx";

function Record({ time, title, text, href }) {
  const inner = (
    <>
      <time>{time}</time>
      <div>
        <h3>{title}</h3>
        {text ? <p>{text}</p> : null}
      </div>
    </>
  );
  if (href?.startsWith("/")) {
    return (
      <Link className="news-card" to={href}>
        {inner}
      </Link>
    );
  }
  if (href) {
    return (
      <a className="news-card" href={href} target="_blank" rel="noreferrer">
        {inner}
      </a>
    );
  }
  return <article className="news-card">{inner}</article>;
}

function honorLine(item, lang, t) {
  const grade = t(item.grade);
  const note = t(item.note);
  const parts = grade.split(/[·、]/).map((part) => part.trim()).filter(Boolean);
  const covered = parts.length > 0 && parts.every((part) => note.includes(part));
  return covered ? note : lang === "zh" ? `${grade}。${note}` : `${grade}. ${note}`;
}

export default function Home() {
  const { lang, t } = useI18n();
  const awardCount = Object.values(honors).reduce((sum, list) => sum + list.length, 0);
  const fieldwork = newsColumns.find((column) => column.title.en === "Fieldwork");
  const organizing = newsColumns.find((column) => column.title.en === "Organizing");
  const listedPapers = [...papers].sort((a, b) => b.year - a.year);
  const secondaryName = lang === "zh" ? profile.nameLatin : profile.name.zh;

  const toc = [
    [ui.bioTitle, "bio"],
    [ui.pathTitle, "path", path.length],
    [ui.glanceLabel, "tracks", research.tracks.length],
    [ui.projectsShort, "projects", grants.length],
    [ui.papersTitle, "papers", papers.length],
    [ui.awardsTitle, "awards", awardCount],
    [ui.serviceShort, "service", service.length],
    [fieldwork.title, "fieldwork", fieldwork.items.length],
    [organizing.title, "organizing", organizing.items.length],
  ];

  return (
    <div className="shell dossier">
      <div className="dossier-open">
        <div className="dossier-open-main">
          <header className="dossier-id">
            <img src={profile.portrait} alt={t(profile.name)} />
            <div>
              <h1>
                {lang === "zh" ? profile.name.zh : profile.name.en}
                <span>{secondaryName}</span>
              </h1>
              <div className="dossier-lines">
                <p>
                  {t(path[0].title)}
                  <span className="now-tag">{t(ui.current)}</span>
                </p>
                <p>{t(profile.org)}</p>
                <p>{t(profile.post)}</p>
              </div>
              <p className="dossier-mail">
                <a className="line-link" href={`mailto:${profile.email}`}>
                  {profile.email}
                </a>
                {profile.github ? (
                  <a className="line-link" href={profile.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                ) : null}
              </p>
            </div>
          </header>

          <nav className="dossier-toc" aria-label={lang === "zh" ? "本页目录" : "On this page"}>
            {toc.map(([label, id, count]) => (
              <a key={id} href={`#${id}`}>
                {t(label)}
                {count ? <span> ({count})</span> : null}
              </a>
            ))}
          </nav>

          <section className="block" id="bio" aria-labelledby="bio-title">
            <h2 id="bio-title">{t(ui.bioTitle)}</h2>
            <p className="lede">{t(profile.lede)}</p>
          </section>
        </div>

        <aside className="dossier-side">
          <p className="side-label">{t(ui.glanceLabel)}</p>
          <ul className="side-links">
            {research.tracks.map((track) => (
              <li key={track.index}>
                <a href="#tracks">{t(track.title)}</a>
              </li>
            ))}
          </ul>
          <dl className="skill-list">
            {profile.skills.map((item) => (
              <div key={item.label.en}>
                <dt>{t(item.label)}</dt>
                <dd>{t(item.text)}</dd>
              </div>
            ))}
          </dl>
          <figure className="qr-card">
            <img src="/homepage-qr.png" alt={t(ui.qrNote)} width="96" height="96" />
            <figcaption>{t(ui.qrNote)}</figcaption>
          </figure>
        </aside>
      </div>

      <section className="block" id="path" aria-labelledby="path-title">
        <h2 id="path-title">{t(ui.pathTitle)}</h2>
        <div className="path-board">
          {path.map((item) => (
            <article className="path-card" key={item.title.en}>
              <time>{t(item.period)}</time>
              <h3>
                {t(item.title)}
                {item.current ? <span className="now-tag">{t(ui.current)}</span> : null}
              </h3>
              <p>{t(item.org)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="block" id="tracks" aria-labelledby="tracks-title">
        <h2 id="tracks-title">{t(ui.glanceLabel)}</h2>
        <div className="theme-board">
          {research.tracks.map((track) => (
            <article key={track.index}>
              <h3>{t(track.title)}</h3>
              <p>{t(track.text)}</p>
              <TrackPapers paperIds={track.paperIds} lang={lang} className="theme-papers" />
            </article>
          ))}
        </div>
      </section>

      <section className="block" id="projects" aria-labelledby="projects-title">
        <h2 id="projects-title">{t(ui.projectsShort)}</h2>
        <div className="grant-list">
          {grants.map((item) => (
            <article key={item.id}>
              <h3>{t(item.title)}</h3>
              <p>
                {t(item.org)} · {item.no}
              </p>
              <p>{t(item.members)}</p>
              <p>{t(item.closed)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="block" id="papers" aria-labelledby="papers-title">
        <h2 id="papers-title">{t(ui.papersTitle)}</h2>
        <div className="news-list">
          {listedPapers.map((paper) => (
            <Record
              key={paper.id}
              time={String(paper.year)}
              title={t(paper.title)}
              text={
                lang === "zh"
                  ? `${t(paper.authors)}。${t(paper.venue)}。${t(paper.role)}`
                  : `${t(paper.authors)}. ${t(paper.venue)}. ${t(paper.role)}`
              }
              href={paper.href || `/research#paper-${paper.id}`}
            />
          ))}
        </div>
      </section>

      <section className="block" id="awards" aria-labelledby="awards-title">
        <h2 id="awards-title">{t(ui.awardsTitle)}</h2>
        {[
          [ui.researchHonors, honors.research],
          [ui.teachingHonors, honors.teaching],
          [ui.practiceHonors, honors.practice],
          [ui.personalHonors, honors.personal],
        ].map(([label, items]) => (
          <div key={label.en}>
            <h3 className="honor-label">{t(label)}</h3>
            <div className="news-list">
              {items.map((item) => (
                <Record
                  key={`${item.year}-${item.grade.zh}-${item.title.zh}`}
                  time={item.year}
                  title={t(item.title)}
                  text={honorLine(item, lang, t)}
                  href={item.href}
                />
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="block" id="service" aria-labelledby="service-title">
        <h2 id="service-title">{t(ui.serviceShort)}</h2>
        <div className="service-grid">
          {service.map((item) => (
            <article key={item.title.en}>
              <h3>{t(item.title)}</h3>
              <p>{t(item.text)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="block" id="fieldwork" aria-labelledby="fieldwork-title">
        <h2 id="fieldwork-title">{t(fieldwork.title)}</h2>
        <div className="news-list">
          {fieldwork.items.map((item) => (
            <Record
              key={`${item.date}-${item.title.zh}`}
              time={item.date}
              title={t(item.title)}
              text={t(item.text)}
              href={item.href}
            />
          ))}
        </div>
      </section>

      <section className="block" id="organizing" aria-labelledby="organizing-title">
        <h2 id="organizing-title">{t(organizing.title)}</h2>
        <div className="news-list">
          {organizing.items.map((item) => (
            <Record
              key={`${item.date}-${item.title.zh}`}
              time={item.date}
              title={t(item.title)}
              text={t(item.text)}
              href={item.href}
            />
          ))}
        </div>
      </section>

    </div>
  );
}
