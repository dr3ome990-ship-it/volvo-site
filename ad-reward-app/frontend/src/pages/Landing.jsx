import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Landing() {
  const { user } = useAuth();

  return (
    <div className="landing">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo">✦</span>
          <span className="brand-name">AdReward</span>
        </div>
        <div className="nav-links">
          {user ? (
            <Link to="/dashboard" className="btn btn-primary">
              Dashboard
            </Link>
          ) : (
            <Link to="/login" className="btn btn-primary">
              Get Started
            </Link>
          )}
        </div>
      </nav>

      <main className="hero">
        <div className="hero-content">
          <span className="badge">Coming Soon</span>
          <h1>
            Earn Rewards by
            <br />
            <span className="gradient-text">Watching Ads</span>
          </h1>
          <p className="hero-subtitle">
            A simple way to earn points by engaging with content you love.
            Sign in to start tracking your rewards.
          </p>
          {!user && (
            <Link to="/login" className="btn btn-primary btn-lg">
              Start Earning
            </Link>
          )}
          {user && (
            <Link to="/dashboard" className="btn btn-primary btn-lg">
              Go to Dashboard
            </Link>
          )}
        </div>

        <div className="features">
          <div className="feature-card">
            <div className="feature-icon">🎯</div>
            <h3>Watch Ads</h3>
            <p>View short advertisements and earn points instantly.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💰</div>
            <h3>Collect Points</h3>
            <p>Your points accumulate with every ad you watch.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🏆</div>
            <h3>Track Progress</h3>
            <p>Monitor your balance and earnings in real-time.</p>
          </div>
        </div>
      </main>
    </div>
  );
}