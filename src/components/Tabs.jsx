import { TABS } from "../data.jsx";

const NAMES = Object.keys(TABS);

export default function Tabs({ tab, onChange }) {
  const onKeyDown = (e) => {
    const i = NAMES.indexOf(tab);
    if (e.key === "ArrowRight") onChange(NAMES[(i + 1) % NAMES.length]);
    if (e.key === "ArrowLeft") onChange(NAMES[(i + NAMES.length - 1) % NAMES.length]);
  };
  return (
    <div className="tabs" role="tablist" aria-label="Outcomes" id="about" onKeyDown={onKeyDown}>
      {NAMES.map((n) => (
        <button
          key={n}
          className="tab"
          role="tab"
          aria-selected={tab === n}
          tabIndex={tab === n ? 0 : -1}
          onClick={() => onChange(n)}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
