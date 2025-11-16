import { useState } from "react";
import Login from "./Login";
import Signup from "./Signup";

function Auth({ onAuthenticated }) {
  const [showLogin, setShowLogin] = useState(true);

  const handleLogin = (formData) => {
    console.log("Login data:", formData);
    // In a real app, you would validate credentials here
    onAuthenticated({ type: "login", data: formData });
  };

  const handleSignup = (formData) => {
    console.log("Signup data:", formData);
    // In a real app, you would create account here
    onAuthenticated({ type: "signup", data: formData });
  };

  const handleSkip = () => {
    onAuthenticated({ type: "guest" });
  };

  return (
    <>
      {showLogin ? (
        <Login
          onLogin={handleLogin}
          onSwitchToSignup={() => setShowLogin(false)}
          onSkip={handleSkip}
        />
      ) : (
        <Signup
          onSignup={handleSignup}
          onSwitchToLogin={() => setShowLogin(true)}
          onSkip={handleSkip}
        />
      )}
    </>
  );
}

export default Auth;
