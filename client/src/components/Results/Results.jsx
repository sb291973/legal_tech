import "./Results.css";

function Results() {
  return (
    <section className="results section">
      <div className="container results-wrapper">

        <div className="results-left">
          <h2>Results That Matter</h2>
          <p>
            LexFlow turns contracts into measurable growth outcomes for modern teams.
          </p>
        </div>

        <div className="results-right">
          <div className="result-stat">
            <h3>40%</h3>
            <span>Faster Deal Cycles</span>
          </div>

          <div className="result-stat">
            <h3>90%</h3>
            <span>Fewer Missed Renewals</span>
          </div>

          <div className="result-stat">
            <h3>7%</h3>
            <span>Revenue Leakage Recovered</span>
          </div>

          <div className="result-stat">
            <h3>60%</h3>
            <span>Less Manual Review Time</span>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Results;