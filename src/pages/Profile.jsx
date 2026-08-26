import { useState } from "react";
import "../styles/Profile.css";

function Profile({ onContinue, onBack }) {
  const [username, setUsername] = useState("");
  const [error, setError] = useState("");
  const [touched, setTouched] = useState(false);
  const [loading, setLoading] = useState(false);

  function validateUsername(value) {
    const trimmedValue = value.trim();

    if (!trimmedValue) {
      return "Please enter a username";
    }

    if (trimmedValue.length < 3) {
      return "Username must be at least 3 characters";
    }

    if (trimmedValue.length > 20) {
      return "Username must be 20 characters or less";
    }

    if (!/^[a-zA-Z0-9_]+$/.test(trimmedValue)) {
      return "Only letters, numbers and _ are allowed";
    }

    return "";
  }

  function handleUsernameChange(e) {
    const value = e.target.value;

    // Maximum 20 characters
    if (value.length > 20) {
      return;
    }

    setUsername(value);

    if (touched) {
      setError(validateUsername(value));
    }
  }

  function handleBlur() {
    setTouched(true);
    setError(validateUsername(username));
  }

  function handleContinue() {
    if (loading) {
      return;
    }

    setTouched(true);

    const validationError = validateUsername(username);

    if (validationError) {
      setError(validationError);
      return;
    }

    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onContinue();
    }, 800);
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        {/* TOP HEADER */}
        <div className="profile-header">
          <div className="profile-logo">E°</div>

          <div className="profile-ready">GETTING READY</div>
        </div>

        {/* MAIN CONTENT */}
        <div className="profile-content">
          <h1>
            Create a username that fits your
            <br />
            vibe!
          </h1>

          <label htmlFor="username">USERNAME</label>

          <input
            id="username"
            type="text"
            value={username}
            maxLength={20}
            autoComplete="off"
            disabled={loading}
            onChange={handleUsernameChange}
            onBlur={handleBlur}
            aria-invalid={Boolean(error)}
          />

          {error && <span className="profile-error">{error}</span>}

          <p>
            All your Superlatives and Invites will come your way with this
            <br />
            name, so make it unforgettable!
          </p>
        </div>

        {/* BOTTOM BUTTONS */}
        <div className="profile-buttons">
          <button
            className="profile-next"
            onClick={handleContinue}
            disabled={loading || Boolean(error) || !username.trim()}
          >
            {loading ? "LOADING..." : "NEXT"}
          </button>

          <button className="profile-back" onClick={onBack} disabled={loading}>
            BACK
          </button>
        </div>
      </div>
    </div>
  );
}

export default Profile;
