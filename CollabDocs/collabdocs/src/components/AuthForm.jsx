
import { useState } from "react";

import {
  Mail,
  LockKeyhole,
  UserRound,
  Eye,
  EyeOff
} from "lucide-react";

function AuthForm() {

  const [activeTab, setActiveTab] = useState("signin");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const isSignIn = activeTab === "signin";

  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const password = formData.get("password");
    const confirmPassword = formData.get("confirmPassword");

    if (!isSignIn && password !== confirmPassword) {
      setMessage("Passwords do not match.");
      return;
    }

    setMessage(
      isSignIn
        ? "Sign in form is ready. Authentication will be connected next."
        : "Signup form is ready. Authentication will be connected next."
    );
  }

  return (
    <section className="auth-form-section">

      <div className="auth-form-container">

        {/* Authentication Tabs */}

        <div className="auth-tabs">

          <button
            type="button"
            className={isSignIn ? "active" : ""}
            onClick={() => {
              setActiveTab("signin");
              setMessage("");
            }}
          >
            Sign In
          </button>

          <button
            type="button"
            className={!isSignIn ? "active" : ""}
            onClick={() => {
              setActiveTab("signup");
              setMessage("");
            }}
          >
            Sign Up
          </button>

        </div>

        {/* Heading */}

        <div className="auth-heading">

          <h2>
            {isSignIn ? "Welcome back!" : "Create an account"}
          </h2>

          <p>
            {isSignIn
              ? "Sign in to your CollabDocs account"
              : "Join CollabDocs and start collaborating"}
          </p>

        </div>

        {/* Form */}

        <form onSubmit={handleSubmit}>

          {!isSignIn && (
            <div className="input-group">
              <UserRound size={19} />

              <input
                type="text"
                name="fullName"
                placeholder="Full name"
                required
              />
            </div>
          )}

          <div className="input-group">
            <Mail size={19} />

            <input
              type="email"
              name="email"
              placeholder="Email address"
              required
            />
          </div>

          <div className="input-group">
            <LockKeyhole size={19} />

            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              minLength={6}
              required
            />

            <button
              type="button"
              className="password-toggle"
              onClick={() => setShowPassword(!showPassword)}
              aria-label="Toggle password visibility"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {!isSignIn && (
            <div className="input-group">
              <LockKeyhole size={19} />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm password"
                minLength={6}
                required
              />
            </div>
          )}

          {isSignIn && (
            <div className="form-options">

              <label className="remember-me">
                <input type="checkbox" name="rememberMe" />
                Remember me
              </label>

              <button
                type="button"
                className="forgot-password"
                onClick={() => setMessage(
                  "Password recovery will be connected with Supabase."
                )}
              >
                Forgot password?
              </button>

            </div>
          )}

          {message && (
            <p className="form-message" role="status">
              {message}
            </p>
          )}

          <button type="submit" className="auth-submit">
            {isSignIn ? "Sign In" : "Create Account"}
          </button>

        </form>

        {/* Divider */}

        <div className="auth-divider">
          <span></span>
          <p>or</p>
          <span></span>
        </div>

        {/* Google Button */}

        <button
          type="button"
          className="google-button"
          onClick={() => setMessage(
            "Google authentication will be connected with Supabase."
          )}
        >
          <span className="google-icon">G</span>
          Continue with Google
        </button>

        {/* Bottom Link */}

        <p className="auth-footer">

          {isSignIn
            ? "Don't have an account?"
            : "Already have an account?"}

          <button
            type="button"
            onClick={() => {
              setActiveTab(isSignIn ? "signup" : "signin");
              setMessage("");
            }}
          >
            {isSignIn ? "Sign up" : "Sign in"}
          </button>

        </p>

      </div>

    </section>
  );
}

export default AuthForm;
