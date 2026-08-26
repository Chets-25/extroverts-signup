import { useState } from "react";
import "../styles/Age.css";

function Age({ onContinue, onBack }) {
  const [age, setAge] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  function validateAge(value) {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Age is required.";
    }

    const numericAge = Number(trimmedValue);

    if (numericAge < 18) {
      return "You must be at least 18 years old.";
    }

    if (numericAge > 99) {
      return "Please enter a valid age.";
    }

    return "";
  }

  function handleAgeChange(e) {
    const value = e.target.value;

    // Only numbers
    if (!/^\d{0,2}$/.test(value)) {
      return;
    }

    setAge(value);

    if (touched) {
      setError(validateAge(value));
    }
  }

  function handleBlur() {
    setTouched(true);
    setError(validateAge(age));
  }

  function handleContinue() {
    const validationError = validateAge(age);

    setTouched(true);
    setError(validationError);

    if (validationError) {
      return;
    }

    setLoading(true);

    // Simulate submission
    setTimeout(() => {
      setLoading(false);
      onContinue();
    }, 700);
  }

  return (
    <div className="age-page">
      <div className="age-container">
        {/* HEADER */}
        <div className="age-header">
          <div className="age-logo">E°</div>

          <div className="age-ready">GETTING READY</div>
        </div>

        {/* CONTENT */}
        <div className="age-content">
          <h1>
            How many years have you been
            <br />
            partying?
          </h1>

          <label htmlFor="age">AGE</label>

          <input
            id="age"
            type="text"
            inputMode="numeric"
            maxLength={2}
            value={age}
            onChange={handleAgeChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(error)}
            autoComplete="off"
          />

          {error && <span className="age-error">{error}</span>}

          {!error && (
            <p>
              We need your age to verify you're eligible and help others
              <br />
              know who they're connecting with.
            </p>
          )}
        </div>

        {/* BUTTONS */}
        <div className="age-buttons">
          <button
            className="age-next"
            onClick={handleContinue}
            disabled={loading}
          >
            {loading ? "SAVING..." : "NEXT"}
          </button>

          <button className="age-back" onClick={onBack} disabled={loading}>
            BACK
          </button>
        </div>
      </div>
    </div>
  );
}

export default Age;
