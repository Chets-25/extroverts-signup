import { useState } from "react";

import Landing from "./pages/Landing";
import Terms from "./pages/Terms";
import Location from "./pages/Location";
import Email from "./pages/Email";
import Verify from "./pages/Verify";
import Profile from "./pages/Profile";
import Name from "./pages/Name";
import Age from "./pages/Age";
import Pronouns from "./pages/Pronouns";
import Success from "./pages/Success";

function App() {
  const [page, setPage] = useState("landing");

  if (page === "terms") {
    return <Terms onContinue={() => setPage("location")} />;
  }

  if (page === "location") {
    return <Location onContinue={() => setPage("email")} />;
  }

  if (page === "email") {
    return <Email onContinue={() => setPage("verify")} />;
  }

  if (page === "verify") {
    return (
      <Verify
        onContinue={() => setPage("profile")}
        onBack={() => setPage("email")}
      />
    );
  }

  if (page === "profile") {
    return (
      <Profile
        onContinue={() => setPage("name")}
        onBack={() => setPage("verify")}
      />
    );
  }

  if (page === "name") {
    return (
      <Name
        onContinue={() => setPage("age")}
        onBack={() => setPage("profile")}
      />
    );
  }

  if (page === "age") {
    return (
      <Age
        onContinue={() => setPage("pronouns")}
        onBack={() => setPage("name")}
      />
    );
  }

  if (page === "pronouns") {
    return (
      <Pronouns
        onContinue={() => setPage("completed")}
        onBack={() => setPage("age")}
      />
    );
  }

  if (page === "completed") {
    return <Success />;
  }

  return <Landing onContinue={() => setPage("terms")} />;
}

export default App;
