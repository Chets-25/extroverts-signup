import "../styles/Terms.css";

function Terms({ onContinue }) {
  return (
    <div className="terms-page">
      <div className="terms-container">
        {/* LOGO */}
        <div className="terms-logo">E°</div>

        {/* TERMS TEXT */}
        <div className="terms-content">
          <h1>
            BY USING THIS APP, YOU’RE AGREEING TO KEEP THINGS FUN, SAFE, AND
            RESPECTFUL... AND ALSO AGREEING TO OUR TERMS AND CONDITIONS.
            POLITENESS IS A MUST—TREAT OTHERS HOW YOU’D WANT TO BE TREATED.
            EVERYONE HERE IS LOOKING FOR REASONS TO <span>PARTY</span>, SO BRING
            YOUR BEST VIBE AND EXPECT THE SAME FROM OTHERS. LET’S PARTY
            RESPONSIBLY AND MAKE EVERY EXPERIENCE A GREAT ONE!
          </h1>
        </div>

        {/* BOTTOM */}
        <div className="terms-bottom">
          <p className="terms-note">To proceed, accept Terms and Conditions</p>

          <button onClick={onContinue}>ACCEPT</button>
        </div>
      </div>
    </div>
  );
}

export default Terms;
