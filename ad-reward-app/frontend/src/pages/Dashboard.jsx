import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user, loading, logout } = useAuth();

  if (loading) {
    return (
      <div className="page-center">
        <div className="spinner" />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo">✦</span>
          <span className="brand-name">AdReward</span>
        </div>
        <div className="nav-links">
          <button onClick={logout} className="btn btn-outline">
            Sign Out
          </button>
        </div>
      </nav>

      <main className="dashboard-content">
        <div className="welcome-section">
          <div className="user-info">
            {user.avatar && (
              <img
                src={user.avatar}
                alt={user.name}
                className="avatar"
              />
            )}
            <div>
              <h1>Welcome back, {user.name.split(" ")[0]}!</h1>
              <p className="text-muted">{user.email}</p>
            </div>
          </div>
        </div>

        <div className="stats-grid">
          <div className="stat-card points-card">
            <div className="stat-icon">⭐</div>
            <div className="stat-content">
              <span className="stat-label">Your Points</span>
              <span className="stat-value">{user.points.toLocaleString()}</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">📺</div>
            <div className="stat-content">
              <span className="stat-label">Ads Watched</span>
              <span className="stat-value">0</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon">🏅</div>
            <div className="stat-content">
              <span className="stat-label">Rank</span>
              <span className="stat-value">Beginner</span>
            </div>
          </div>
        </div>

        <div className="activity-section">
          <h2>Recent Activity</h2>
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <p>No activity yet. Start watching ads to earn points!</p>
          </div>
        </div>
      </main>
    </div>
  );
}