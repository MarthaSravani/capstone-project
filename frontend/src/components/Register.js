import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import styles from "./AuthCard.module.css";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "viewer",
  });
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    try {
      await axios.post(
        `${process.env.REACT_APP_API_URL}/api/auth/register`,
        form
      );
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className={styles.bgWrap}>
      <div className={styles.card}>
        <div className={styles.logoCircle}>
          <i className="fas fa-user-plus" style={{ color: "#fff", fontSize: "2rem" }} />
        </div>
        <div className={styles.heading}>Create Your Account</div>
        <div className={styles.subheading}>
          Already have an account?
          <Link to="/login" className={styles.signupLink}>Login</Link>
        </div>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputWrap}>
            <span className={styles.inputIcon}>
              <i className="fas fa-user" />
            </span>
            <input
              name="name"
              placeholder="Your Name"
              className={styles.input}
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.inputWrap}>
            <span className={styles.inputIcon}>
              <i className="fas fa-envelope" />
            </span>
            <input
              name="email"
              type="email"
              placeholder="email address"
              className={styles.input}
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.inputWrap}>
            <span className={styles.inputIcon}>
              <i className="fas fa-lock" />
            </span>
            <input
              name="password"
              type="password"
              placeholder="Password"
              className={styles.input}
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>
          <div className={styles.inputWrap}>
            <span className={styles.inputIcon}>
              <i className="fas fa-tag" />
            </span>
            <select
              name="role"
              className={styles.input}
              value={form.role}
              onChange={handleChange}
              required
            >
              <option value="viewer">Viewer</option>
              <option value="admin">Admin</option>
            </select>
          </div>
          {error && <div style={{ color: "#e53e3e", marginBottom: "10px" }}>{error}</div>}
          <button type="submit" className={styles.btn}>
            Register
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
