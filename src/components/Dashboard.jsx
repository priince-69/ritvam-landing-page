import { TABS } from "../data.jsx";

const SIDE = ["Dashboard", "Policies", "Traces", "Efficiency"];

export default function Dashboard({ tab }) {
  const d = TABS[tab];
  return (
    <div className="dash" aria-hidden="true">
      <div className="dtop">Ritvam<i /></div>
      <div className="dbody">
        <div className="side">
          {SIDE.map((s, i) => (
            <span key={s} className={i === 0 ? "on" : ""}>{s}</span>
          ))}
        </div>
        <div className="main">
          <h4>{d.title}</h4>
          <div className="dm">
            {d.metrics.map((m) => (
              <div key={m.name}>
                <small>{m.name.split(" ").slice(0, 2).join(" ")}</small>
                <b>{m.value}</b>
              </div>
            ))}
          </div>
          <div className="spark">
            {d.bars.map((v, i) => (
              <i key={i} style={{ height: v + "%" }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
