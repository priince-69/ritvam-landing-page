import { useEffect, useRef, useState } from "react";

const EMAIL = /^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/;

export default function DemoModal({ onClose }) {
  const [form, setForm] = useState({ name: "", email: "", team: "Security" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const firstField = useRef(null);

  useEffect(() => {
    firstField.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!EMAIL.test(form.email)) next.email = "Enter a work email, like name@company.com.";
    setErrors(next);
    if (Object.keys(next).length) return;

    // TODO: send `form` to your backend, e.g.
    // await fetch("/api/demo", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    setSent(true);
  };

  return (
    <div className="ov" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="modal" role="dialog" aria-modal="true" aria-labelledby="dm-t">
        {sent ? (
          <>
            <h3 id="dm-t">Demo requested</h3>
            <p>
              Thanks, {form.name.split(" ")[0]}. We’ll email {form.email} with times for a private walkthrough.
            </p>
            <div className="mr">
              <button className="btn" onClick={onClose}>Close</button>
            </div>
          </>
        ) : (
          <>
            <h3 id="dm-t">Get a private demo</h3>
            <p>Tell us who you are and we’ll set up a walkthrough on your use case.</p>
            <label>
              Full name
              <input ref={firstField} value={form.name} onChange={set("name")} autoComplete="name" aria-invalid={!!errors.name} />
              {errors.name && <span className="err">{errors.name}</span>}
            </label>
            <label>
              Work email
              <input type="email" value={form.email} onChange={set("email")} autoComplete="email" aria-invalid={!!errors.email} />
              {errors.email && <span className="err">{errors.email}</span>}
            </label>
            <label>
              Your team
              <select value={form.team} onChange={set("team")}>
                {["Security", "Compliance", "Engineering"].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <div className="mr">
              <button className="btn ghost" onClick={onClose}>Cancel</button>
              <button className="btn teal" onClick={submit}>Request demo</button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
