import React, { useEffect, useState } from "react";
import "../styles/Dashboard.css";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { api, authHeaders } from "../api/client";

const Dashboard = () => {
  const [token] = useState(JSON.parse(localStorage.getItem("auth")) || "");
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const fetchMe = async () => {
    try {
      const { data } = await api.get("/api/v1/me", authHeaders(token));
      setUser(data.user);
    } catch (error) {
      const msg = error?.response?.data?.error || error.message;
      toast.error(msg);
      if (error?.response?.status === 401) {
        navigate("/login");
      }
    }
  };

  useEffect(() => {
    if (!token) {
      toast.warn("Please login first to access dashboard");
      navigate("/login");
      return;
    }
    fetchMe();
  }, [token]);

  return (
    <div className="dashboard-main">
      <h1>Dashboard</h1>
      <p>
        {user ? (
          <>Hi {user.name}! Your email is <b>{user.email}</b>.</>
        ) : (
          "Loading..."
        )}
      </p>
      <Link to="/logout" className="logout-button">Logout</Link>
    </div>
  );
};

export default Dashboard;
