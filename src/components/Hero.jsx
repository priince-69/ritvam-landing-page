export default function Hero({ onDemo }) {
  return (
    <div className="hero" id="platform">
      <h1>
        Secure and Compliant AI: Governance, Observability, Context, and Inference for Enterprises.
      </h1>
      <p>
        Your unified platform for auditing, controlling, and scaling AI agents and models across any environment.
      </p>
      <button className="btn teal" onClick={onDemo}>Get a Private Demo</button>
    </div>
  );
}
