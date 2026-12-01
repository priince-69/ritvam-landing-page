export default function Footer({ theme, onToggle }) {
  return (
    <footer>
      <div className="wrap">
        <div className="fr">
          <span>© 2026 Ritvam Technologies Inc.</span>
          <div className="fl">
            <a href="#platform">Platform</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#top">Legal</a>
            <span>Mode</span>
            <button
              className="sw"
              role="switch"
              aria-checked={theme === "dark"}
              aria-label="Dark mode"
              onClick={onToggle}
            />
          </div>
        </div>
        <div className="built">
         
          Made with ❤️
        </div>
      </div>
    </footer>
  );
}
