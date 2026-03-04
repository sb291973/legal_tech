import "./HowItWorks.css";

function HowItWorks() {
  return (
    <section className="how section">
      <div className="container">

        <h2 className="how-title">
          How LexFlow Works
        </h2>

        <div className="how-grid">

          <div className="how-card">
            <div className="step-number">1</div>
            <h3>Upload or Integrate</h3>
            <p>Connect Google Drive, Dropbox, or upload contracts directly.</p>
          </div>

          <div className="how-card">
            <div className="step-number">2</div>
            <h3>AI Extracts Intelligence</h3>
            <p>Clauses, obligations, risks and renewals are automatically identified.</p>
          </div>

          <div className="how-card">
            <div className="step-number">3</div>
            <h3>Monitor & Optimize</h3>
            <p>Track deadlines, enforce terms, and prevent revenue leakage.</p>
          </div>

          <div className="how-card">
            <div className="step-number">4</div>
            <h3>Gain Strategic Insights</h3>
            <p>Real-time dashboards for leadership and board reporting.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default HowItWorks;