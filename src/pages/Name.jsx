import { useState } from "react";
import "../styles/Name.css";

function Name({ onContinue, onBack }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  function validateName(value) {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Please enter your name";
    }

    if (trimmedValue.length < 2) {
      return "Name must be at least 2 characters";
    }

    if (trimmedValue.length > 30) {
      return "Name must be less than 30 characters";
    }

    if (!/^[A-Za-z\s]+$/.test(trimmedValue)) {
      return "Name can contain only letters";
    }

    return "";
  }

  function handleChange(e) {
    const value = e.target.value;

    if (value.length > 30) {
      return;
    }

    setName(value);

    if (touched) {
      setError(validateName(value));
    }
  }

  function handleBlur() {
    setTouched(true);
    setError(validateName(name));
  }

  function handleContinue() {
    const validationError = validateName(name);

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
    <div className="name-page">
      <div className="name-container">
        {/* HEADER */}
        <div className="name-header">
          <div className="name-logo">E°</div>

          <div className="name-ready">GETTING READY</div>
        </div>

        {/* CONTENT */}
        <div className="name-content">
          <h1>
            "Name, please, for the party
            <br />
            check!"
          </h1>

          <label htmlFor="name">NAME</label>

          <input
            id="name"
            type="text"
            value={name}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder=""
            autoComplete="off"
            aria-invalid={Boolean(error)}
          />

          {error && <p className="name-error">{error}</p>}

          {!error && (
            <p className="name-description">
              This is the name shown as on members and requests. Cannot
              <br />
              be changed later.
            </p>
          )}
        </div>

        {/* BUTTONS */}
        <div className="name-buttons">
          <button
            className="name-next"
            onClick={handleContinue}
            disabled={loading}
          >
            {loading ? "SAVING..." : "NEXT"}
          </button>

          <button className="name-back" onClick={onBack} disabled={loading}>
            BACK
          </button>
        </div>
      </div>
    </div>
  );
}

export default Name;
