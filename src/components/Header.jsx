export default function Header({ onDemo }) {
  return (
    <header>
      <div className="wrap nav">
        <a className="logo" href="#top" aria-label="Ritvam home">
          Ritvam
        </a>

        <a className="l" href="#platform">
          Platform
        </a>
        <a className="l" href="#capabilities">
          Capabilities
        </a>
        <a className="l" href="#about">
          About
        </a>
        <button className="btn" onClick={onDemo}>
          Request Demo
        </button>
      </div>
    </header>
  );
}
