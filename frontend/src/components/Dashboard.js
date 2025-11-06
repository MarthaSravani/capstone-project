import React from "react";
import styles from "./AuthCard.module.css";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className={styles.bgWrap}>
      <div className={styles.card}>
        <div className={styles.logoCircle}>
          <i className="fas fa-circle-notch fa-spin" style={{ color: "#fff", fontSize: "2rem" }} />
        </div>
        <div className={styles.heading}>Welcome Back</div>
        <div className={styles.subheading}>
          You are logged in as <span style={{ color: "#3196FF", fontWeight: 500 }}>{user?.role}</span>
        </div>
        <button className={styles.btn} onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
