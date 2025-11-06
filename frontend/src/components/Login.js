import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import styles from "./AuthCard.module.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        { email, password }
      );
      login(res.data.token);
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className={styles.bgWrap}>
      <div className={styles.card}>
        <div className={styles.logoCircle}>
          <i className="fas fa-circle-notch fa-spin" style={{ color: "#fff", fontSize: "2rem" }} />
        </div>
        <div className={styles.heading}>Welcome Back</div>
        <div className={styles.subheading}>
          Don&apos;t have an account yet?
          <Link to="/register" className={styles.signupLink}>Sign up</Link>
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputWrap}>
            <span className={styles.inputIcon}>
              <i className="fas fa-envelope" />
            </span>
            <input
              type="email"
              placeholder="Email Anode address"
              className={styles.input}
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
          </div>
          <div className={styles.inputWrap}>
            <span className={styles.inputIcon}>
              <i className="fas fa-lock" />
            </span>
            <input
              type="password"
              placeholder="Password"
              className={styles.input}
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <div style={{ color: "#e53e3e", marginBottom: "10px" }}>{error}</div>}
          <button type="submit" className={styles.btn}>
            Login
          </button>
        </form>
        <div className={styles.orSep}>OR</div>
        <div className={styles.socialRow}>
          <button className={styles.socialBtn}><i className="fab fa-apple"></i></button>
          <button className={styles.socialBtn}><i className="fab fa-google"></i></button>
          <button className={styles.socialBtn}><i className="fab fa-x-twitter"></i></button>
        </div>
      </div>
    </div>
  );
}
