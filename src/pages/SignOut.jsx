import { useEffect } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import { useAuth } from "../context/useAuth";

const SignOut = () => {
  const { logout } = useAuth();

  useEffect(() => {
    logout();
  }, [logout]);

  return (
    <AuthLayout
      title="You're signed out"
      subtitle="Your session has been securely ended"
    >
      <div className="success-state">
        <div className="success-icon">✓</div>

        <h2>Signed out successfully</h2>

        <p>
          You have been safely signed out of your AuthNova account.
        </p>

        <Link to="/login" className="auth-button success-button">
          Sign In Again
        </Link>
      </div>
    </AuthLayout>
  );
};

export default SignOut;