import "../styles/Landing.css";

function Landing({ onContinue }) {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <div className="logo">E°</div>

        <div className="landing-text">
          <h1>
            <span>AN APP ONLY FOR</span>
            EXTROVERTS
          </h1>

          <p>
            <span>Warning:</span> Entering may lead to spontaneous dancing and
            unsolicited high-fives!
          </p>
        </div>

        <button onClick={onContinue}>CONTINUE</button>
      </div>
    </div>
  );
}

export default Landing;
