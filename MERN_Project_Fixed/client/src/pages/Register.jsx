import React, { useEffect, useState } from "react";
import Image from "../assets/image.png";
import Logo from "../assets/logo.png";
import GoogleSvg from "../assets/icons8-google.svg";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import "../styles/Register.css";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client.js";
import { toast } from "react-toastify";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);

  // SAFE read from localStorage (avoid JSON.parse on null)
  let initialAuth = null;
  try {
    const raw = localStorage.getItem("auth");
    initialAuth = raw ? JSON.parse(raw) : null;
  } catch {
    initialAuth = null;
  }
  const [auth] = useState(initialAuth);

  const navigate = useNavigate();

  const handleRegisterSubmit = async (e) => {
    e.preventDefault();

    const name = `${e.target.name.value.trim()} ${e.target.lastname.value.trim()}`.trim();
    const email = e.target.email.value.trim();
    const password = e.target.password.value;
    const confirmPassword = e.target.confirmPassword.value;

    if (!name || !email || !password || !confirmPassword) {
      toast.error("Please fill all inputs");
      return;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords don't match");
      return;
    }

    try {
      // NOTE: Make sure the backend route matches this path:
      // If your server is <API_BASE>/api/v1/register, this is correct.
      const { data } = await api.post("/api/v1/register", { name, email, password });
      toast.success(data?.message || "Registration successful");
      navigate("/login");
    } catch (err) {
      const msg = err?.response?.data?.error || err?.response?.data?.message || err.message;
      toast.error(msg);
    }
  };

  useEffect(() => {
    // If you store something like { token: "..." } in "auth", this check works.
    if (auth && (auth.token || typeof auth === "string")) {
      toast.success("You already logged in");
      navigate("/dashboard");
    }
  }, [auth, navigate]);

  return (
    <div className="register-main">
      <div className="register-left">
        <img src={Image} alt="" />
      </div>
      <div className="register-right">
        <div className="register-right-container">
          <div className="register-logo">
            <img src={Logo} alt="" />
          </div>
          <div className="register-center">
            <h2>Welcome to our website!</h2>
            <p>Please enter your details</p>
            <form onSubmit={handleRegisterSubmit}>
              <input type="text" placeholder="Name" name="name" required />
              <input type="text" placeholder="Lastname" name="lastname" required />
              <input type="email" placeholder="Email" name="email" required />

              <div className="pass-input-div">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  name="password"
                  required
                />
                {showPassword ? (
                  <FaEyeSlash onClick={() => setShowPassword(false)} />
                ) : (
                  <FaEye onClick={() => setShowPassword(true)} />
                )}
              </div>

              <div className="pass-input-div">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  name="confirmPassword"
                  required
                />
                {showPassword ? (
                  <FaEyeSlash onClick={() => setShowPassword(false)} />
                ) : (
                  <FaEye onClick={() => setShowPassword(true)} />
                )}
              </div>

              <div className="register-center-buttons">
                <button type="submit">Sign Up</button>
                <button type="button" disabled>
                  <img src={GoogleSvg} alt="" />
                  Sign Up with Google
                </button>
              </div>
            </form>
          </div>

          <p className="login-bottom-p">
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
