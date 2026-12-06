import { Link } from "react-router-dom";
import { useAuth } from "../context/useAuth";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <main className="dashboard-page">
      <div className="dashboard-card">
        <div className="dashboard-logo">A</div>

        <p className="dashboard-label">AUTHNOVA DASHBOARD</p>

        <h1>
          Welcome, <span>{user?.name || "User"}</span> 👋
        </h1>

        <p className="dashboard-email">
          {user?.email || "user@example.com"}
        </p>

        <p className="dashboard-description">
          You are successfully authenticated and signed in to your account.
        </p>

        <Link to="/signout" className="auth-button dashboard-button">
          Sign Out
        </Link>
      </div>
    </main>
  );
};

export default Dashboard;