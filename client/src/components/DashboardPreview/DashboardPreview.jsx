import "./DashboardPreview.css";

function DashboardPreview() {
  return (
    <section className="dashboard section">
      <div className="container">

        <h2 className="section-title">
          See LexFlow In Action
        </h2>

        <div className="dashboard-card">

          <div className="dashboard-header">
            <span className="dot red"></span>
            <span className="dot yellow"></span>
            <span className="dot green"></span>
          </div>

          <div className="dashboard-body">
            <div className="left-panel">
              <div className="block"></div>
              <div className="block"></div>
              <div className="block"></div>
            </div>

            <div className="right-panel">
              <div className="chart"></div>
              <div className="table"></div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

export default DashboardPreview;