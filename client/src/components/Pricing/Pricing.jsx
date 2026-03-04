import "./Pricing.css";

function Pricing() {
  return (
    <section className="pricing section">
      <div className="container">

        <h2 className="pricing-title">Choose Your Plan</h2>

        <div className="pricing-grid">

          <div className="pricing-card">
            <h3>Starter</h3>
            <div className="price">$49<span>/mo</span></div>

            <ul>
              <li>Active Repository</li>
              <li>Guardian Alerts</li>
              <li>Email Support</li>
            </ul>

            <button className="pricing-btn secondary">
              Start Free Trial
            </button>
          </div>

          <div className="pricing-card popular">
            <div className="popular-badge">Most Popular</div>

            <h3>Growth</h3>
            <div className="price">$99<span>/mo</span></div>

            <ul>
              <li>All 5 Engines</li>
              <li>AI Negotiator</li>
              <li>Compliance Monitoring</li>
              <li>Priority Support</li>
            </ul>

            <button className="pricing-btn primary">
              Start Free Trial
            </button>
          </div>

          <div className="pricing-card">
            <h3>Scale</h3>
            <div className="price">$199<span>/mo</span></div>

            <ul>
              <li>Everything in Growth</li>
              <li>Advanced Analytics</li>
              <li>Board Reporting</li>
              <li>Dedicated Manager</li>
            </ul>

            <button className="pricing-btn secondary">
              Contact Sales
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Pricing;