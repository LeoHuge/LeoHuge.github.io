import { useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { profile, ui } from "../data/site.js";
import { useI18n } from "../language.jsx";
import { MenuIcon } from "./Icons.jsx";

const titles = {
  "/": ui.pages.home,
  "/research": ui.pages.research,
  "/tools": ui.pages.tools,
  "/teaching": ui.pages.teaching,
  "/blog": ui.pages.blog,
};

export default function Layout() {
  const { lang, setLang, t } = useI18n();
  const location = useLocation();
  const [open, setOpen] = useState(false);
  const pathRef = useRef(location.pathname);
  const langRef = useRef(lang);

  useLayoutEffect(() => {
    setOpen(false);
    const page = location.pathname.startsWith("/blog/")
      ? ui.pages.blog
      : titles[location.pathname] || ui.pages.home;
    const name =
      lang === "zh"
        ? `${profile.name.zh} ${profile.nameLatin}`
        : `${profile.name.en} ${profile.name.zh}`;
    document.title = `${name} | ${page[lang]}`;

    const pathChanged = pathRef.current !== location.pathname;
    const langChanged = langRef.current !== lang;
    pathRef.current = location.pathname;
    langRef.current = lang;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!pathChanged && langChanged) {
      if (!reduce) {
        const main = document.getElementById("content");
        if (main) {
          main.style.animation = "none";
          void main.offsetWidth;
          main.style.animation = "";
        }
      }
      return;
    }

    if (location.hash) {
      const node = document.querySelector(location.hash);
      if (node) {
        node.scrollIntoView({ block: "start", behavior: pathChanged || reduce ? "auto" : "smooth" });
        return;
      }
    }
    if (pathChanged) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [location, lang]);

  const links = ui.nav.map((item) => (
    <NavLink key={item.to} to={item.to} end={item.to === "/"}>
      {item[lang]}
    </NavLink>
  ));

  const displayName = lang === "zh" ? profile.name.zh : profile.name.en;

  return (
    <div className="app-frame">
      <a className="skip-link" href="#content">
        {t(ui.skip)}
      </a>
      <header className="mast">
        <div className="mast-row">
          <Link to="/" className="mast-name">
            {displayName}
          </Link>
          <nav className={open ? "mast-nav is-open" : "mast-nav"} aria-label={lang === "zh" ? "主导航" : "Primary"}>
            {links}
          </nav>
          <div className="mast-tools">
            <button
              className="language-button"
              type="button"
              aria-label={lang === "zh" ? "Switch to English" : "切换到中文"}
              onClick={() => setLang(lang === "zh" ? "en" : "zh")}
            >
              <span className={lang === "zh" ? "on" : undefined}>中文</span>
              <span className={lang === "en" ? "on" : undefined}>EN</span>
            </button>
            <button
              className="menu-button"
              type="button"
              aria-expanded={open}
              aria-label={open ? (lang === "zh" ? "关闭菜单" : "Close menu") : lang === "zh" ? "打开菜单" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <MenuIcon open={open} />
            </button>
          </div>
        </div>
      </header>
      <div className="sheet">
        <main id="content" className="arrive" key={location.pathname}>
          <Outlet />
        </main>
        <footer className="colophon">
          <span>{lang === "zh" ? `${profile.name.zh} ${profile.nameLatin}` : `${profile.name.en} ${profile.name.zh}`}</span>
          <span>{t(profile.footerNote)}</span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </div>
    </div>
  );
}
