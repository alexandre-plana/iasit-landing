export function NavBar() {
  return (
    <nav className="nav">
      <a className="nav__logo" href="#top" aria-label="iasit home">
        iasit<span>_</span>
      </a>
      <div className="nav__links" aria-label="Primary navigation">
        <a href="#flow-engine">Flow</a>
        <a href="#explainers">Context</a>
        <a href="#disk">Artifacts</a>
      </div>
      <a className="link-button link-button--primary link-button--small" href="#flow-engine">
        Open workspace
      </a>
    </nav>
  );
}
