import { useState } from "react";
import { Link } from "react-router-dom";

import AuthLayout from "../components/AuthLayout";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";

const ResetPassword = () => {
  const [formData, setFormData] = useState({
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const getPasswordStrength = (password) => {
    if (!password) {
      return {
        label: "",
        percentage: 0,
      };
    }

    if (password.length < 6) {
      return {
        label: "Weak",
        percentage: 30,
      };
    }

    if (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password) &&
      /[^A-Za-z0-9]/.test(password)
    ) {
      return {
        label: "Strong",
        percentage: 100,
      };
    }

    return {
      label: "Medium",
      percentage: 65,
    };
  };

  const strength = getPasswordStrength(formData.password);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.password) {
      newErrors.password = "New password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must contain at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
    }, 1200);
  };

  if (success) {
    return (
      <AuthLayout
        title="Password reset"
        subtitle="Your password has been successfully updated"
      >
        <div className="success-state">
          <div className="success-icon">✓</div>

          <h2>Password updated!</h2>

          <p>
            Your password has been changed successfully. You can now sign in
            with your new password.
          </p>

          <Link to="/login" className="auth-button success-button">
            Continue to Sign In
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      title="Create new password"
      subtitle="Choose a strong password for your account"
    >
      <form className="auth-form" onSubmit={handleSubmit}>
        <PasswordInput
          label="New password"
          name="password"
          value={formData.password}
          onChange={handleChange}
          placeholder="Enter new password"
          error={errors.password}
        />

        {formData.password && (
          <div className="password-strength">
            <div className="strength-header">
              <span>Password strength</span>
              <strong>{strength.label}</strong>
            </div>

            <div className="strength-track">
              <div
                className="strength-bar"
                style={{ width: `${strength.percentage}%` }}
              ></div>
            </div>

            <p>
              Use 8+ characters with uppercase, numbers and special
              characters for a stronger password.
            </p>
          </div>
        )}

        <PasswordInput
          label="Confirm password"
          name="confirmPassword"
          value={formData.confirmPassword}
          onChange={handleChange}
          placeholder="Confirm new password"
          error={errors.confirmPassword}
        />

        <Button type="submit" loading={loading}>
          Reset Password
        </Button>

        <p className="signup-text">
          Remember your password?{" "}
          <Link to="/login" className="signup-link">
            Back to Sign In
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default ResetPassword;