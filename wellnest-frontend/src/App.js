// src/App.js
import { useState, useEffect } from "react";
import BmiCalculator from "./pages/BmiCalculator";
import Trackers from "./pages/Trackers";

import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import { FiHome, FiUserPlus, FiUser, FiBarChart2, FiActivity, FiBookOpen, FiUsers, FiTrendingUp } from "react-icons/fi";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import SetupProfile from "./pages/SetupProfile";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AnalyticsPage from "./pages/AnalyticsPage";
import WorkoutAnalyticsDetail from "./pages/detailed-analytics/WorkoutAnalyticsDetail";
import NutritionAnalyticsDetail from "./pages/detailed-analytics/NutritionAnalyticsDetail";
import SleepAnalyticsDetail from "./pages/detailed-analytics/SleepAnalyticsDetail";
import WaterIntakeAnalyticsDetail from "./pages/detailed-analytics/WaterIntakeAnalyticsDetail";
import StepsAnalyticsDetail from "./pages/detailed-analytics/StepsAnalyticsDetail";
import GoalProgressDetail from "./pages/detailed-analytics/GoalProgressDetail";
import HealthMetricsDetail from "./pages/detailed-analytics/HealthMetricsDetail";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import TrainerMatching from "./pages/TrainerMatching";


import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";
import RoleDashboard from "./components/RoleDashboard";
import "./index.css";

const App = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isInitializing, setIsInitializing] = useState(true);
  const [userRole, setUserRole] = useState(null);

  // Initialize authentication state once
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");
    console.log("App initializing, token exists:", !!token, "role:", role, "role type:", typeof role);
    setIsLoggedIn(!!token);
    setUserRole(role);
    setIsInitializing(false);
  }, []);

  // Handle login success
  const handleLoginSuccess = () => {
    console.log("Login success called, updating state");
    const role = localStorage.getItem("role");
    console.log("Role after login:", role, "type:", typeof role);
    setIsLoggedIn(true);
    setUserRole(role);
  };

  // Handle logout
  const handleLogout = () => {
    console.log("Logout called, clearing state");
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("profileComplete");
    setIsLoggedIn(false);
    setUserRole(null);
  };

  // Listen for storage changes from other tabs only
  useEffect(() => {
    const handleStorage = (e) => {
      if (e.key === "token") {
        const hasToken = !!e.newValue;
        const role = localStorage.getItem("role");
        console.log("Storage event - token changed:", hasToken, "role:", role);
        setIsLoggedIn(hasToken);
        setUserRole(role);
      }
    };

    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  // Show loading during initialization
  if (isInitializing) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        backgroundColor: '#f8fafc'
      }}>
        <div>Loading...</div>
      </div>
    );
  }

  return (
    <Router>
      <header className="top-nav">
        <div className="logo">
          <span className="logo-dot" />
          Wellnest
        </div>

        <nav>
          {/* Not logged in -> show Login / Register only */}
          {!isLoggedIn && (
            <>
              <NavLink to="/" className="nav-link">
                <FiHome />
                <span>Login</span>
              </NavLink>
              <NavLink to="/register" className="nav-link">
                <FiUserPlus />
                <span>Register</span>
              </NavLink>
            </>
          )}

          {/* Logged in -> show role-based navigation */}
          {isLoggedIn && (
            <>
              {/* Dashboard - Available to all users */}
              <NavLink to="/dashboard" className="nav-link">
                <FiBarChart2 />
                <span>Dashboard</span>
              </NavLink>

              {/* User-only navigation items */}
              {userRole === 'ROLE_USER' && (
                <>
                  <NavLink to="/trackers" className="nav-link">
                    <FiActivity />
                    <span>Trackers</span>
                  </NavLink>

                  <NavLink to="/analytics" className="nav-link">
                    <FiTrendingUp />
                    <span>Analytics</span>
                  </NavLink>

                  <NavLink to="/trainers" className="nav-link">
                    <FiUsers />
                    <span>Trainer Matching</span>
                  </NavLink>
                </>
              )}

              {/* Profile - Available to all users */}
              <NavLink to="/profile" className="nav-link">
                <FiUser />
                <span>Profile</span>
              </NavLink>

              {/* Health Blog - Available to all users */}
              <NavLink to="/blog" className="nav-link">
                <FiBookOpen />
                <span>Health Blog</span>
              </NavLink>
            </>
          )}
        </nav>
      </header>

      <main>
        <Routes>
          {/* Public routes */}
          <Route
            path="/"
            element={<Login onLoginSuccess={handleLoginSuccess} />}
          />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />

          {/* Protected routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <RoleDashboard onLogout={handleLogout} />
              </ProtectedRoute>
            }
          />

          <Route
            path="/trackers"
            element={
              <RoleProtectedRoute allowedRoles={['ROLE_USER']}>
                <Trackers />
              </RoleProtectedRoute>
            }
          />

          <Route
            path="/blog"
            element={
              <ProtectedRoute>
                <Blog />
              </ProtectedRoute>
            }
          />
          <Route
            path="/blog/:id"
            element={
              <ProtectedRoute>
                <BlogPost />
              </ProtectedRoute>
            }
          />

          <Route
            path="/trainers"
            element={
              <RoleProtectedRoute allowedRoles={['ROLE_USER']}>
                <TrainerMatching />
              </RoleProtectedRoute>
            }
          />



          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/setup-profile"
            element={
              <ProtectedRoute>
                <SetupProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/bmi-calculator"
            element={
              <ProtectedRoute>
                <BmiCalculator />
              </ProtectedRoute>
            }
          />

          <Route
            path="/analytics"
            element={
              <RoleProtectedRoute allowedRoles={['ROLE_USER']}>
                <AnalyticsPage />
              </RoleProtectedRoute>
            }
          />
          <Route path="/analytics/workout" element={<RoleProtectedRoute allowedRoles={['ROLE_USER']}><WorkoutAnalyticsDetail /></RoleProtectedRoute>} />
          <Route path="/analytics/nutrition" element={<RoleProtectedRoute allowedRoles={['ROLE_USER']}><NutritionAnalyticsDetail /></RoleProtectedRoute>} />
          <Route path="/analytics/sleep" element={<RoleProtectedRoute allowedRoles={['ROLE_USER']}><SleepAnalyticsDetail /></RoleProtectedRoute>} />
          <Route path="/analytics/water" element={<RoleProtectedRoute allowedRoles={['ROLE_USER']}><WaterIntakeAnalyticsDetail /></RoleProtectedRoute>} />
          <Route path="/analytics/steps" element={<RoleProtectedRoute allowedRoles={['ROLE_USER']}><StepsAnalyticsDetail /></RoleProtectedRoute>} />
          <Route path="/analytics/goals" element={<RoleProtectedRoute allowedRoles={['ROLE_USER']}><GoalProgressDetail /></RoleProtectedRoute>} />
          <Route path="/analytics/health" element={<RoleProtectedRoute allowedRoles={['ROLE_USER']}><HealthMetricsDetail /></RoleProtectedRoute>} />
        </Routes>
      </main>
    </Router>
  );
};

export default App;