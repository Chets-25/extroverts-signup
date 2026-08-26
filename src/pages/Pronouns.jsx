import { useState } from "react";
import "../styles/Pronouns.css";

function Pronouns({ onContinue, onBack }) {
  const [pronouns, setPronouns] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  function validatePronouns(value) {
    if (!value.trim()) {
      return "Please select your pronouns.";
    }

    return "";
  }

  function handlePronounsChange(e) {
    const value = e.target.value;

    setPronouns(value);

    if (touched) {
      setError(validatePronouns(value));
    }
  }

  function handleBlur() {
    setTouched(true);
    setError(validatePronouns(pronouns));
  }

  function handleContinue() {
    const validationError = validatePronouns(pronouns);

    setTouched(true);
    setError(validationError);

    if (validationError) {
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onContinue();
    }, 700);
  }

  return (
    <div className="pronouns-page">
      <div className="pronouns-container">
        {/* HEADER */}
        <div className="pronouns-header">
          <div className="pronouns-logo">E°</div>

          <div className="pronouns-ready">GETTING READY</div>
        </div>

        {/* CONTENT */}
        <div className="pronouns-content">
          <h1>
            What are your
            <br />
            pronouns?
          </h1>

          <label htmlFor="pronouns">PRONOUNS</label>

          <div className="pronouns-select-wrapper">
            <select
              id="pronouns"
              value={pronouns}
              onChange={handlePronounsChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(error)}
            >
              <option value="" disabled>
                Select your pronouns
              </option>

              <option value="He/Him">He/Him</option>
              <option value="She/Her">She/Her</option>
              <option value="They/Them">They/Them</option>
              <option value="He/They">He/They</option>
              <option value="She/They">She/They</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {error && <span className="pronouns-error">{error}</span>}

          {!error && (
            <p>
              Your pronouns help others know how to address you
              <br />
              respectfully.
            </p>
          )}
        </div>

        {/* BUTTONS */}
        <div className="pronouns-buttons">
          <button
            className="pronouns-next"
            onClick={handleContinue}
            disabled={loading}
          >
            {loading ? "SAVING..." : "NEXT"}
          </button>

          <button className="pronouns-back" onClick={onBack} disabled={loading}>
            BACK
          </button>
        </div>
      </div>
    </div>
  );
}

export default Pronouns;
