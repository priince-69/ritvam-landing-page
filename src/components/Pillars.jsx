import { PILLARS } from "../data.jsx";

export default function Pillars({ active, onSelect }) {
  return (
    <>
      <h2 id="capabilities">The Four Pillars of AI Governance</h2>
      <div className="pillars">
        {PILLARS.map((p) => (
          <button
            key={p.id}
            className="card"
            aria-pressed={active === p.id}
            onClick={() => onSelect(p)}
          >
            {p.icon}
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </button>
        ))}
      </div>
    </>
  );
}
