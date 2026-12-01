import { TABS } from "../data.jsx";

export default function Metrics({ tab }) {
  return (
    <div className="mets" role="tabpanel">
      {TABS[tab].metrics.map((m) => (
        <div key={m.name} className={"met" + (m.kind === "wide" ? " wide" : "")}>
          <b>{m.name}</b>
          <div className="v">
            {m.value}
            {m.kind === "ok" && (
              <span className="chk" role="img" aria-label="Passing">
                <svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" /></svg>
              </span>
            )}
          </div>
          <small>{m.note}</small>
        </div>
      ))}
    </div>
  );
}
