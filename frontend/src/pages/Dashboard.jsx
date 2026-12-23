
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  UserRound,
  Mail,
  ShieldCheck,
  LogOut,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const { user, token, logout } = useAuth();

  const [profile, setProfile] = useState(user);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await axios.get(
         `${import.meta.env.VITE_API_URL}/api/auth/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setProfile(response.data.user);

      } catch (err) {
        if (err.response?.status === 401) {
          logout();
          navigate("/login", { replace: true });
          return;
        }

        setError("Unable to load profile information.");
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchProfile();
    } else {
      navigate("/login", { replace: true });
    }
  }, [token]);

  const handleLogout = async () => {
    try {
      await axios.post(
        `${import.meta.env.VITE_API_URL}/api/auth/logout`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
    } catch (err) {
      console.error("Logout API error:", err);
    } finally {
      logout();
      navigate("/login", { replace: true });
    }
  };

  if (loading) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  const initials = profile?.name
    ? profile.name
        .split(" ")
        .map((word) => word[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="dashboard-page">

      {/* Navbar */}
      <nav className="dashboard-navbar">

        <div className="navbar-brand">
          <div className="brand-icon">
            <ShieldCheck size={23} />
          </div>
          <h2>AuthSystem</h2>
        </div>

        <div className="navbar-right">
          <div className="navbar-user">
            <div className="small-avatar">{initials}</div>
            <span>{profile?.name}</span>
          </div>

          <button
            className="logout-btn"
            onClick={handleLogout}
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>

      </nav>

      {/* Main Content */}
      <main className="dashboard-container">

        <div className="welcome-section">
          <div>
            <span className="welcome-label">
              PERSONAL DASHBOARD
            </span>

            <h1>
              Welcome back, {profile?.name?.split(" ")[0]}!
            </h1>

            <p>
              Manage your account and view your profile information.
            </p>
          </div>

          <div className="welcome-icon">
            <UserRound size={35} />
          </div>
        </div>

        {error && (
          <div className="dashboard-error">{error}</div>
        )}

        {/* Overview Cards */}
        <div className="overview-grid">

          <div className="overview-card">
            <div className="overview-icon blue-icon">
              <UserRound size={22} />
            </div>

            <div>
              <p>Account Type</p>
              <h3>Registered User</h3>
            </div>
          </div>

          <div className="overview-card">
            <div className="overview-icon green-icon">
              <ShieldCheck size={22} />
            </div>

            <div>
              <p>Account Status</p>
              <h3 className="active-text">Active</h3>
            </div>
          </div>

        </div>

        {/* Profile Section */}
        <section className="profile-section">

          <div className="section-heading">
            <div>
              <h2>My Profile</h2>
              <p>Your personal account information</p>
            </div>

            <span className="verified-badge">
              <CheckCircle2 size={15} />
              Verified Session
            </span>
          </div>

          <div className="profile-card">

            <div className="profile-top">

              <div className="profile-avatar">
                {initials}
              </div>

              <div className="profile-heading">
                <h3>{profile?.name || "User"}</h3>
                <p>Registered Account</p>
              </div>

            </div>

            <div className="profile-divider"></div>

            <div className="profile-details">

              <div className="detail-item">
                <div className="detail-icon">
                  <UserRound size={20} />
                </div>

                <div>
                  <span>Full Name</span>
                  <h4>{profile?.name || "Not available"}</h4>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <Mail size={20} />
                </div>

                <div>
                  <span>Email Address</span>
                  <h4>{profile?.email || "Not available"}</h4>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <ShieldCheck size={20} />
                </div>

                <div>
                  <span>Account Status</span>
                  <h4 className="active-text">Authenticated</h4>
                </div>
              </div>

              <div className="detail-item">
                <div className="detail-icon">
                  <CalendarDays size={20} />
                </div>

                <div>
                  <span>Account Created</span>
                  <h4>
                    {profile?.createdAt
                      ? new Date(profile.createdAt).toLocaleDateString()
                      : "Not available"}
                  </h4>
                </div>
              </div>

            </div>

          </div>

        </section>

        {/* Footer */}
        <footer className="dashboard-footer">
          <p>© 2026 AuthSystem. All rights reserved.</p>
          <span>Secure User Authentication System</span>
        </footer>

      </main>

    </div>
  );
}

export default Dashboard;
