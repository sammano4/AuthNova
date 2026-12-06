import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";

const SignUp = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [accountCreated, setAccountCreated] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = "Enter at least 3 characters";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password =
        "Password must contain at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword =
        "Please confirm your password";
    } else if (
      formData.password !== formData.confirmPassword
    ) {
      newErrors.confirmPassword =
        "Passwords do not match";
    }

    if (!acceptedTerms) {
      newErrors.terms =
        "Please accept the terms and conditions";
    }

    return newErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setAccountCreated(true);
    }, 1200);
  };

  if (accountCreated) {
    return (
      <AuthLayout
        title="Account created!"
        subtitle="Your AuthNova account is ready to use"
      >
        <div className="account-success">
          <div className="success-icon account-success-icon">
            ✓
          </div>

          <span className="success-badge">
            ACCOUNT CREATED
          </span>

          <h2>You're all set, {formData.fullName.split(" ")[0]}!</h2>

          <p>
            Your account has been created successfully.
            You can now sign in and start using AuthNova.
          </p>

          <div className="created-email">
            <span>Account email</span>
            <strong>{formData.email}</strong>
          </div>

          <button
            type="button"
            className="auth-button"
            onClick={() => navigate("/login")}
          >
            Continue to Sign In
          </button>

          <p className="success-footer">
            Welcome to AuthNova ✨
          </p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create your account"
      subtitle="Join AuthNova and get started today"
    >
      <form
        className="auth-form"
        onSubmit={handleSubmit}
        noValidate
      >
        <Input
          label="Full name"
          name="fullName"
          value={formData.fullName}
          onChange={handleChange}
          placeholder="Enter your full name"
          error={errors.fullName}
        />

        <Input
          label="Email address"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="you@example.com"
          error={errors.email}
        />

        <PasswordInput
          label="Password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Create a password"
          error={errors.password}
        />

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm your password"
          error={errors.confirmPassword}
        />

        <div>
          <label className="remember-me">
            <input
              type="checkbox"
              checked={acceptedTerms}
              onChange={(event) => {
                setAcceptedTerms(event.target.checked);

                setErrors((previous) => ({
                  ...previous,
                  terms: "",
                }));
              }}
            />

            <span>
              I agree to the{" "}
              <a href="#terms" className="signup-link">
                Terms & Conditions
              </a>
            </span>
          </label>

          {errors.terms && (
            <span className="error-message">
              {errors.terms}
            </span>
          )}
        </div>

        <Button type="submit" loading={loading}>
          Create Account
        </Button>

        <p className="signup-text">
          Already have an account?{" "}
          <Link to="/login" className="signup-link">
            Sign in
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default SignUp;