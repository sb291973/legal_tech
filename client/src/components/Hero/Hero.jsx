import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="container hero-inner">

        <h1 className="hero-title">
          Take Control of Every Contract.
          <br />
          <span className="hero-highlight">
            From Signature to Revenue.
          </span>
        </h1>

        <p className="hero-subtitle">
          AI-powered contract operations platform built for growing businesses.
        </p>

        <div className="hero-cta">
          <button className="hero-btn">
            Start Free Trial
          </button>
        </div>

      </div>
    </section>
  );
}

export default Hero;