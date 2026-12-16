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

function countsByYear(items, getYear) {
  const map = new Map();
  items.forEach((item) => {
    const year = Number(getYear(item));
    map.set(year, (map.get(year) || 0) + 1);
  });
  return [...map.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([year, count]) => ({ year, count }));
}

function YearBars({ series, label }) {
  const max = Math.max(1, ...series.map((item) => item.count));
  if (!series.length) return null;
  return (
    <figure className="year-bars">
      <div className="year-bars-plot">
        {series.map((item) => (
          <span
            key={item.year}
            style={{ height: `${Math.max(16, Math.round((item.count / max) * 100))}%` }}
            title={`${item.year} ${item.count}`}
          />
        ))}
      </div>
      <figcaption>
        <span>{series[0].year}</span>
        <span>{label}</span>
        <span>{series[series.length - 1].year}</span>
      </figcaption>
    </figure>
  );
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
  const paperYears = countsByYear(papers, (paper) => paper.year);
  const grantYears = countsByYear(grants, (item) => item.period.zh);
  const closedGrants = grants.filter((item) => item.closed).length;
  const paperTypes = ["期刊论文", "会议论文", "报刊"]
    .map((zh) => ({
      label: lang === "zh" ? zh : papers.find((paper) => paper.type.zh === zh)?.type.en,
      count: papers.filter((paper) => paper.type.zh === zh).length,
    }))
    .filter((item) => item.count);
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
            <p className="dossier-unit">{t(profile.org)}</p>
            <p className="dossier-unit">{t(profile.post)}</p>
          </div>
        </div>
        <YearBars series={paperYears} label={lang === "zh" ? "逐年成果" : "Output by year"} />
      </header>

      <div className="dossier-contact">
        <p>{lang === "zh" ? "邮箱" : "Email"}</p>
        <a href={`mailto:${profile.email}`}>{profile.email}</a>
        {profile.github ? (
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
        ) : null}
      </div>

      <nav className="dossier-toc" aria-label={lang === "zh" ? "本页目录" : "On this page"}>
        {toc.map(([label, id, count]) => (
          <a key={id} href={`#${id}`}>
            {t(label)}
            {count ? <span> ({count})</span> : null}
          </a>
        ))}
      </nav>

      <section className="profile-split">
        <div id="bio">
          <h2 id="bio-title">{t(ui.bioTitle)}</h2>
          <p className="lede">{t(profile.lede)}</p>
          <dl className="skill-list">
            {profile.skills.map((item) => (
              <div key={item.label.en}>
                <dt>{t(item.label)}</dt>
                <dd>{t(item.text)}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div id="path">
          <h2 id="path-title">{t(ui.pathTitle)}</h2>
          {path.map((item) => (
            <article className="appoint" key={item.title.en}>
              <h3>
                {t(item.title)}
                {item.current ? <span className="now-tag">{t(ui.current)}</span> : null}
              </h3>
              <p>{t(item.org)}</p>
              <p>{t(item.period)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="block" id="tracks" aria-labelledby="tracks-title">
        <h2 id="tracks-title">{t(ui.glanceLabel)}</h2>
        <div className="topic-row">
          {research.tracks.map((track) => (
            <a key={track.index} href="#tracks">
              {t(track.title)}
            </a>
          ))}
        </div>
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
        <div className="section-meter">
          <YearBars series={grantYears} label={lang === "zh" ? "逐年课题" : "Projects by year"} />
          <dl className="meter-counts">
            <div>
              <dt>{closedGrants}</dt>
              <dd>{lang === "zh" ? "已结题" : "Finished"}</dd>
            </div>
            <div>
              <dt>{grants.length - closedGrants}</dt>
              <dd>{lang === "zh" ? "在研" : "Active"}</dd>
            </div>
          </dl>
        </div>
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
        <div className="section-meter">
          <YearBars series={paperYears} label={lang === "zh" ? "逐年成果" : "Output by year"} />
          <dl className="meter-counts">
            {paperTypes.map((item) => (
              <div key={item.label}>
                <dt>{item.count}</dt>
                <dd>{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="output-list">
          {listedPapers.map((paper) => {
            const href = paper.href || `/research#paper-${paper.id}`;
            const title = t(paper.title);
            const meta =
              lang === "zh"
                ? `${t(paper.authors)}，${paper.year}。${t(paper.venue)}。${t(paper.role)}`
                : `${t(paper.authors)}, ${paper.year}. ${t(paper.venue)}. ${t(paper.role)}`;
            const heading = href.startsWith("/") ? (
              <Link to={href}>{title}</Link>
            ) : (
              <a href={href} target="_blank" rel="noreferrer">
                {title}
              </a>
            );
            return (
              <article className="output" key={paper.id}>
                <h3>{heading}</h3>
                <p>{meta}</p>
              </article>
            );
          })}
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

      <figure className="qr-card dossier-qr">
        <img src="/homepage-qr.png" alt={t(ui.qrNote)} width="96" height="96" />
        <figcaption>{t(ui.qrNote)}</figcaption>
      </figure>
    </div>
  );
}
