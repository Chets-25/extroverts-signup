import { useState, useRef } from "react";
import "../styles/Verify.css";

function Verify({ onContinue, onBack, email }) {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const inputRefs = useRef([]);

  const DEMO_OTP = "123456";

  function handleChange(value, index) {
    // Only allow one numeric digit
    if (!/^\d?$/.test(value)) {
      return;
    }

    const newOtp = [...otp];
    newOtp[index] = value;

    setOtp(newOtp);

    // Clear error when user starts correcting OTP
    if (error) {
      setError("");
    }

    // Move to next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  }

  function handleKeyDown(e, index) {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  }

  function handlePaste(e) {
    e.preventDefault();

    const pastedValue = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);

    if (!pastedValue) {
      return;
    }

    const newOtp = ["", "", "", "", "", ""];

    pastedValue.split("").forEach((digit, index) => {
      newOtp[index] = digit;
    });

    setOtp(newOtp);
    setError("");

    const nextIndex = Math.min(pastedValue.length, 5);
    inputRefs.current[nextIndex]?.focus();
  }

  function handleVerify() {
    if (loading) {
      return;
    }

    const enteredOtp = otp.join("");

    // Empty / incomplete OTP
    if (enteredOtp.length !== 6) {
      setError("Please enter the 6-digit OTP.");
      return;
    }

    // Wrong OTP
    if (enteredOtp !== DEMO_OTP) {
      setError("Invalid OTP. Please try again.");
      return;
    }

    // Correct OTP
    setError("");
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      onContinue();
    }, 1000);
  }

  function handleResend() {
    if (loading || resending) {
      return;
    }

    setResending(true);
    setError("");
    setOtp(["", "", "", "", "", ""]);

    setTimeout(() => {
      setResending(false);
      inputRefs.current[0]?.focus();
    }, 800);
  }

  return (
    <div className="verify-page">
      <div className="verify-container">
        {/* LOGO */}
        <div className="verify-logo">E°</div>

        {/* OTP SECTION */}
        <div className="verify-content">
          <h1>ENTER OTP</h1>

          <div className="otp-container">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(element) => {
                  inputRefs.current[index] = element;
                }}
                className="otp-input"
                type="password"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                disabled={loading || resending}
                onChange={(e) => handleChange(e.target.value, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                onPaste={handlePaste}
                aria-label={`OTP digit ${index + 1}`}
              />
            ))}
          </div>

          {error && <p className="verify-error">{error}</p>}

          <button
            className="resend-button"
            onClick={handleResend}
            disabled={loading || resending}
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>

          <button
            className="verify-button"
            onClick={handleVerify}
            disabled={loading}
          >
            {loading ? "VERIFYING..." : "VERIFY"}
          </button>

          <button className="back-button" onClick={onBack} disabled={loading}>
            GO BACK
          </button>

          <p className="verify-info">
            ⓘ A 6-digit OTP has been sent to
            <br />
            {email || "your email address"}.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Verify;
