import { useState } from "react";
import "../styles/Email.css";

function Email({ onContinue }) {
  const [email, setEmail] = useState("");
  const [newsletter, setNewsletter] = useState(false);
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  function validateEmail(value) {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Please enter your email";
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(trimmedValue)) {
      return "Please enter a valid email";
    }

    return "";
  }

  function handleEmailChange(e) {
    const value = e.target.value;

    setEmail(value);

    if (touched) {
      setError(validateEmail(value));
    }
  }

  function handleBlur() {
    setTouched(true);
    setError(validateEmail(email));
  }

  function handleContinue() {
    if (loading) {
      return;
    }

    setTouched(true);

    const validationError = validateEmail(email);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setLoading(true);

    // Frontend-only submission simulation
    setTimeout(() => {
      setLoading(false);
      onContinue();
    }, 1000);
  }

  return (
    <div className="email-page">
      <div className="email-container">
        {/* LOGO */}
        <div className="email-logo">E°</div>

        {/* MAIN CONTENT */}
        <div className="email-content">
          <h1>Enter your email</h1>

          <input
            className="email-input"
            type="email"
            placeholder="EMAIL"
            value={email}
            onChange={handleEmailChange}
            onBlur={handleBlur}
            disabled={loading}
            aria-invalid={Boolean(error)}
          />

          {error && <p className="email-error">{error}</p>}

          <button
            className="email-proceed"
            onClick={handleContinue}
            disabled={loading}
          >
            {loading ? "VERIFYING..." : "PROCEED"}
          </button>

          <label className="newsletter">
            <input
              type="checkbox"
              checked={newsletter}
              onChange={(e) => setNewsletter(e.target.checked)}
              disabled={loading}
            />

            <span>I'd like to subscribe to your newsletter</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export default Email;
