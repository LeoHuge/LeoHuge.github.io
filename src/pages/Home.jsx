import { useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ctimes, grants, honors, newsColumns, papers, path, profile, research, service, ui } from "../data/site.js";
import { useI18n } from "../language.jsx";
import TrackPapers from "../components/TrackPapers.jsx";

function Record({ time, title, text, lines, href }) {
  const body = lines?.length ? lines : text ? [text] : [];
  const inner = (
    <>
      <time>{time}</time>
      <div>
        <h3>{title}</h3>
        {body.map((line) => (
          <p key={line}>{line}</p>
        ))}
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

function gradeSaid(note, part) {
  const hay = note.toLowerCase();
  const needle = part.toLowerCase();
  if (hay.includes(needle)) return true;
  const words = needle.split(/[^a-z0-9\u4e00-\u9fff]+/).filter((word) => word.length > 1);
  if (words.length > 1 && words.every((word) => hay.includes(word))) return true;
  const compact = part.replace(/\s/g, "");
  if (!/^[\u4e00-\u9fff]+$/.test(compact)) return false;
  let index = 0;
  for (const char of note) {
    if (char === compact[index]) index += 1;
    if (index === compact.length) return true;
  }
  return false;
}

function honorLines(item, t) {
  const grade = t(item.grade);
  const note = t(item.note);
  const parts = grade.split(/[·、]/).map((part) => part.trim()).filter(Boolean);
  const covered = parts.length > 0 && parts.every((part) => gradeSaid(note, part));
  return covered ? [note] : [grade, note].filter(Boolean);
}

const honorTiers = [
  {
    id: "intl",
    zh: "国际级",
    en: "International",
    titles: ["「军山新城杯」绿色智慧城市设计大赛论文赛道"],
  },
  {
    id: "national",
    zh: "国家级",
    en: "National",
    titles: ["国家奖学金", "中国平安励志计划全国成果汇报优秀调研报告"],
  },
  {
    id: "provincial",
    zh: "省部级",
    en: "Provincial or ministerial",
    titles: [
      "「青创北京」「挑战杯」青砺基层社会治理专项赛",
      "「青创北京」「挑战杯」主体赛",
    ],
  },
];

export default function Home() {
  const { lang, t } = useI18n();
  const [activePaperId, setActivePaperId] = useState(null);
  const [visiblePaperId, setVisiblePaperId] = useState(null);
  const [paperMotion, setPaperMotion] = useState(null);
  const paperPanelRef = useRef(null);
  const awardCount = Object.values(honors).reduce((sum, list) => sum + list.length, 0);
  const fieldwork = newsColumns.find((column) => column.title.en === "Fieldwork");
  const organizing = newsColumns.find((column) => column.title.en === "Organizing");
  const listedPapers = [...papers].sort((a, b) => b.year - a.year);
  const paperYears = countsByYear(papers, (paper) => paper.year);
  const grantYears = countsByYear(grants, (item) => item.period.zh);
  const closedGrants = grants.filter((item) => item.closed).length;
  const paperGroups = [
    { id: "journals", zh: "期刊论文", en: "Journal articles", type: "期刊论文" },
    { id: "conferences", zh: "会议论文", en: "Conference papers", type: "会议论文" },
    { id: "newspapers", zh: "国家级报刊", en: "National newspapers", type: "报刊" },
    { id: "books", zh: "学术著作", en: "Academic books", type: "学术著作" },
  ].map((group) => ({
    ...group,
    items: listedPapers.filter((paper) => paper.type.zh === group.type),
  }));
  const honorGroups = honorTiers.map((tier) => ({
    ...tier,
    items: Object.values(honors)
      .flat()
      .filter((item) => tier.titles.includes(item.title.zh)),
  }));
  const placed = new Set(honorTiers.flatMap((tier) => tier.titles));
  honorGroups.push({
    id: "other",
    zh: "省部级以下",
    en: "Below provincial",
    items: Object.values(honors)
      .flat()
      .filter((item) => !placed.has(item.title.zh)),
  });
  const visiblePaperGroup = paperGroups.find((group) => group.id === visiblePaperId) || null;

  useLayoutEffect(() => {
    if (!paperMotion) return undefined;
    const panel = paperPanelRef.current;
    if (!panel) return undefined;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const { from, open } = paperMotion;

    panel.style.transition = "none";
    panel.style.height = open ? "auto" : `${from}px`;
    const to = open ? panel.getBoundingClientRect().height : 0;

    const parkMeter = () => {
      const meter = document.querySelector("#papers .section-meter");
      if (!meter) return;
      const meterTop = meter.getBoundingClientRect().top;
      if (meterTop > 96 || meterTop < 56) {
        window.scrollTo({
          top: window.scrollY + meterTop - 72,
          behavior: reduce ? "auto" : "smooth",
        });
      }
    };

    if (reduce || Math.abs(to - from) < 1) {
      panel.style.transition = "";
      panel.style.height = open ? "" : "0px";
      panel.style.overflow = open ? "" : "hidden";
      if (!open) setVisiblePaperId(null);
      else parkMeter();
      return undefined;
    }

    panel.style.height = `${from}px`;
    panel.style.overflow = "hidden";
    panel.getBoundingClientRect();
    panel.style.transition = "height 680ms cubic-bezier(0.22, 1, 0.36, 1)";
    panel.style.height = `${to}px`;
    if (open) parkMeter();

    let settled = false;
    const finish = (event) => {
      if (event.propertyName !== "height" || settled) return;
      settled = true;
      panel.removeEventListener("transitionend", finish);
      panel.style.transition = "";
      panel.style.height = open ? "" : "0px";
      panel.style.overflow = open ? "" : "hidden";
      if (!open) setVisiblePaperId(null);
    };
    panel.addEventListener("transitionend", finish);
    const timer = window.setTimeout(() => finish({ propertyName: "height" }), 760);
    return () => {
      settled = true;
      window.clearTimeout(timer);
      panel.removeEventListener("transitionend", finish);
    };
  }, [paperMotion]);

  const choosePaperGroup = (id) => {
    const panel = paperPanelRef.current;
    const from = panel ? panel.getBoundingClientRect().height : 0;
    const open = activePaperId !== id;
    if (open) setVisiblePaperId(id);
    setActivePaperId(open ? id : null);
    setPaperMotion({ from, open, id, token: Date.now() });
  };

  const secondaryName = lang === "zh" ? profile.nameLatin : profile.name.zh;

  const toc = [
    [ui.bioTitle, "bio"],
    [ui.pathTitle, "path", path.length],
    [ui.glanceLabel, "tracks", research.tracks.length],
    [ui.projectsShort, "projects", grants.length],
    [ui.papersTitle, "papers", papers.length],
    [ui.awardsTitle, "awards", awardCount],
    [ui.serviceShort, "service", service.length],
    [ctimes.title, "ctimes", ctimes.items.length],
    [fieldwork.title, "fieldwork", fieldwork.items.length],
    [organizing.title, "organizing", organizing.items.length],
  ];

  return (
    <div className="dossier">
      <div className="dossier-head">
        <div className="shell">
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
        <div>
          <p>{lang === "zh" ? "邮箱" : "Email"}</p>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
        {profile.github ? (
          <div>
            <p>GitHub</p>
            <a href={profile.github} target="_blank" rel="noreferrer">
              {profile.github.replace(/^https?:\/\/(www\.)?github\.com\//, "")}
            </a>
          </div>
        ) : null}
      </div>
        </div>
      </div>

      <nav className="dossier-toc" aria-label={lang === "zh" ? "本页目录" : "On this page"}>
        <div className="shell">
        {toc.map(([label, id, count]) => (
          <a key={id} href={`#${id}`}>
            {t(label)}
            {count ? <span> ({count})</span> : null}
          </a>
        ))}
        </div>
      </nav>

      <div className="dossier-sheet">
      <div className="shell">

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
      </div>
      </div>

      <div className="dossier-sheet is-tint">
      <div className="shell">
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
      </div>
      </div>

      <div className="dossier-sheet">
      <div className="shell">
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
          <div className="meter-counts">
            {paperGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={activePaperId === group.id ? "is-on" : undefined}
                aria-expanded={activePaperId === group.id}
                aria-controls="papers-panel"
                onClick={() => choosePaperGroup(group.id)}
              >
                <span className="meter-num">{group.items.length}</span>
                <span className="meter-name">{lang === "zh" ? group.zh : group.en}</span>
              </button>
            ))}
          </div>
        </div>
        <div
          className={`paper-reveal${activePaperId ? " is-open" : ""}`}
          id="papers-panel"
          ref={paperPanelRef}
          aria-hidden={!activePaperId}
        >
          {visiblePaperGroup && (
            <div className="paper-reveal-body" key={visiblePaperGroup.id}>
              <h3 className="honor-label">{lang === "zh" ? visiblePaperGroup.zh : visiblePaperGroup.en}</h3>
              <div className="output-list">
                {visiblePaperGroup.items.map((paper) => {
                  const href = paper.href || `/research#paper-${paper.id}`;
                  const title = t(paper.title);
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
                      <p>{t(paper.authors)}</p>
                      <p>
                        {paper.year} {t(paper.venue)}
                      </p>
                      <p>{t(paper.role)}</p>
                    </article>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="block" id="awards" aria-labelledby="awards-title">
        <h2 id="awards-title">{t(ui.awardsTitle)}</h2>
        {honorGroups.map((group) => (
          <div key={group.id}>
            <h3 className="honor-label">{lang === "zh" ? group.zh : group.en}</h3>
            <div className="news-list">
              {group.items.map((item) => (
                <Record
                  key={`${item.year}-${item.grade.zh}-${item.title.zh}`}
                  time={item.year}
                  title={t(item.title)}
                  lines={honorLines(item, t)}
                  href={item.href}
                />
              ))}
            </div>
          </div>
        ))}
      </section>
      </div>
      </div>

      <div className="dossier-sheet is-tint is-practice">
      <div className="shell">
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

      <section className="block" id="ctimes" aria-labelledby="ctimes-title">
        <h2 id="ctimes-title">{t(ctimes.title)}</h2>
        <p className="block-note">{t(ctimes.note)}</p>
        <ul className="ctimes-libs">
          {ctimes.libraries.map((item) => (
            <li key={item.code}>
              <strong>{item.code} · {t(item.mark)}</strong>
              <h3>{t(item.name)}</h3>
              <p>{t(item.text)}</p>
            </li>
          ))}
        </ul>
        <p className="ctimes-index">{t(ctimes.index)}</p>
        <h3 className="honor-label">{t(ctimes.chaptersTitle)}</h3>
        <ul className="ctimes-chapters">
          {ctimes.chapters.map((item) => (
            <li key={item.title.zh}>
              <h3>{t(item.title)}</h3>
              <p>{t(item.text)}</p>
            </li>
          ))}
        </ul>
        <div className="news-list">
          {ctimes.items.map((item) => (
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
      </div>

      <div className="dossier-sheet is-close">
      <div className="shell">
      <figure className="qr-card dossier-qr">
        <img src="/homepage-qr.png" alt={t(ui.qrNote)} width="96" height="96" />
        <figcaption>{t(ui.qrNote)}</figcaption>
      </figure>
      </div>
      </div>
    </div>
  );
}
