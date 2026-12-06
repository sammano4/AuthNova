import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import Button from "../components/Button";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    setError("");

    if (!email.trim()) {
      setError("Email is required");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Enter a valid email address");
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  return (
    <AuthLayout
      title="Forgot your password?"
      subtitle="Enter your email and we'll send you a reset link"
    >
      {!success ? (
        <form className="auth-form" onSubmit={handleSubmit}>
          <Input
            label="Email address"
            type="email"
            name="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            placeholder="you@example.com"
            error={error}
          />

          <Button type="submit" loading={loading}>
            Send Reset Link
          </Button>

          <p className="signup-text">
            Remember your password?{" "}
            <Link to="/login" className="signup-link">
              Back to Sign In
            </Link>
          </p>
        </form>
      ) : (
        <div className="success-state">
          <div className="success-icon">✓</div>

          <h2>Check your inbox</h2>

          <p>
            We've sent a password reset link to{" "}
            <strong>{email}</strong>.
          </p>

          <Link to="/reset-password" className="auth-button success-button">
            Continue to Reset Password
          </Link>

          <Link to="/login" className="back-link">
            Back to Sign In
          </Link>
        </div>
      )}
    </AuthLayout>
  );
};

export default ForgotPassword;