import "../styles/Location.css";

function Location({ onContinue }) {
  const handleEnableLocation = () => {
    if (!navigator.geolocation) {
      alert("Location is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      () => {
        onContinue();
      },
      () => {
        alert("Please allow location access to continue.");
      },
    );
  };

  return (
    <div className="location-page">
      <div className="location-container">
        {/* LOGO */}
        <div className="location-logo">E°</div>

        {/* LOCATION MESSAGE */}
        <div className="location-content">
          <h1>
            TRYING TO FETCH YOUR
            <br />
            <span>LOCATION</span>...
          </h1>
        </div>

        {/* BUTTON */}
        <button className="location-button" onClick={handleEnableLocation}>
          ENABLE LOCATION
        </button>
      </div>
    </div>
  );
}

export default Location;
