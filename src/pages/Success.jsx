import { useEffect, useState } from "react";
import "../styles/Success.css";

function Success() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="success-page">
      <div className="success-container">
        {/* HEADER */}
        <div className="success-header">
          <div className="success-logo">E°</div>

          <div className="success-ready">GETTING READY</div>
        </div>

        {/* CONTENT */}
        <div className="success-content">
          {loading ? (
            <>
              <div className="success-spinner"></div>

              <h1>
                Creating your
                <br />
                profile...
              </h1>
            </>
          ) : (
            <>
              <div className="success-check">✓</div>

              <h1>
                Your profile is
                <br />
                complete!
              </h1>

              <p>
                You're all set. Welcome to
                <br />
                Extroverts.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Success;
