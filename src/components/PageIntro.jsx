export default function PageIntro({ title, aside, children }) {
  return (
    <header className="page-intro">
      <div>
        <h1>{title}</h1>
        {children}
      </div>
      {aside ? <p className="page-aside">{aside}</p> : null}
    </header>
  );
}
