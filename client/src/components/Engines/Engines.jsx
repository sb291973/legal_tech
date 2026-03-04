import { useEffect } from "react";
import "./Engines.css";

function Engines() {

  useEffect(() => {
    const cards = document.querySelectorAll(".engine-card");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );

    cards.forEach((card) => observer.observe(card));
  }, []);

  return (
    <section className="engines section">
      <div className="container">

        <h2 className="engines-title">
          The 5 Engines Powering LexFlow
        </h2>

        <div className="engines-grid">

          <div className="engine-card purple">
            <div className="engine-icon">📁</div>
            <h3>Active Repository</h3>
            <p>AI-powered searchable contract database.</p>
          </div>

          <div className="engine-card blue">
            <div className="engine-icon">🛡️</div>
            <h3>Guardian</h3>
            <p>Monitor obligations & compliance risks.</p>
          </div>

          <div className="engine-card cyan">
            <div className="engine-icon">✍️</div>
            <h3>Negotiator</h3>
            <p>Accelerate deal cycles with AI redlining.</p>
          </div>

          <div className="engine-card teal">
            <div className="engine-icon">💰</div>
            <h3>Value Optimizer</h3>
            <p>Prevent revenue leakage & cost overruns.</p>
          </div>

          <div className="engine-card indigo">
            <div className="engine-icon">📊</div>
            <h3>Intelligence Hub</h3>
            <p>Board-ready contract analytics.</p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Engines;