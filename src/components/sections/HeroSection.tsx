export function HeroSection() {
  return (
    <section id="top" className="hero">
      <div className="kicker">local AI traceability workspace</div>
      <h1>
        The <em>right context</em>,<br />assembled for every step.
      </h1>
      <p className="hero__sub">
        iasit resolves, assembles and injects exactly the context each AI step needs — no more, no less.
        run, verify, fix. Every prompt traceable. Every artifact on disk.
      </p>
      <div className="hero__ctas">
        <a className="link-button link-button--primary" href="#flow-engine">Open workspace</a>
        <a className="link-button link-button--ghost" href="#disk">View canonical formats</a>
      </div>
    </section>
  );
}
