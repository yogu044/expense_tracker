import React from "react";
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Login from "./components/Login";
import Signup from "./components/Signup"
import Dashboard from "./components/Dashboard";
import ExpenseHistory from "./components/ExpenseHistory";
import IncomeHistory from "./components/ IncomeHistory"
import IncomeForm from "./components/IncomeForm";
import ExpenseForm from "./components/ExpenseForm";
import Sidebar from "./charts/Sidebar";
import '../src/App.css'
import Profile from "./components/Profile";
import Bank from'./services/Bank'
import Loan from './services/Loan'
import Goals from './services/Goals'
import Investment from './services/Investment'
import Services from "./components/Services";
import LandingPage from "./components/LandingPage"



function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");
  const isLoggedIn = !!token;

  // Sidebar will be hidden for landing page, login, and register
  const hideSidebar = 
    location.pathname === '/' || 
    location.pathname === '/login' || 
    location.pathname === '/register';

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate('/login');
  };

  return (
    <div className="app-container">
      {!hideSidebar && (
        <Sidebar>
          {isLoggedIn && (
            <button 
              onClick={handleLogout} 
              style={{
                marginTop: '20px', 
                padding: '8px 12px', 
                backgroundColor: '#ef4444', 
                color: 'white', 
                border: 'none', 
                borderRadius: '6px',
                cursor: 'pointer'
              }}
            >
              Logout
            </button>
          )}
        </Sidebar>
      )}

      <div className="main-content">
        <Routes>
          {/* Landing Page - only visible before login */}
          <Route path="/" element={<LandingPage />} />
          
          {/* Auth Pages */}
          <Route path="/register" element={<Signup />} />
          <Route path="/login" element={<Login />} />

          {/* Dashboard & Services - only after login */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/expense-history" element={<ExpenseHistory />} />
          <Route path="/income-history" element={<IncomeHistory />} />
          <Route path="/income-form" element={<IncomeForm />} />
          <Route path="/expense-form" element={<ExpenseForm />} />
          <Route path="/services" element={<Services />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/bank" element={<Bank />} />
          <Route path="/loan" element={<Loan />} />
          <Route path="/goals" element={<Goals />} />
          <Route path="/investment" element={<Investment />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;