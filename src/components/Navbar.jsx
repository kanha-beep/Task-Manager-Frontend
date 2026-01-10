import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import api from "../init/api";

export default function Navbar({isLoggedIn}) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  
  const closeNavbar = () => setIsOpen(false);
  const handleLogout  = async () => {
    // Implement logout logic here
    await api.post("/tasks/auth/logout");
    setIsOpen(false);
  }
  // Close navbar when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow fixed-top">
      <div className="container-fluid px-3">
        <Link className="navbar-brand fw-bold d-flex align-items-center" to="/dashboard">
          <i className="fas fa-tasks me-2 fs-4"></i>
          <span className="d-none d-sm-inline">TaskManager</span>
          <span className="d-inline d-sm-none">TM</span>
        </Link>
        
        <button 
          className="navbar-toggler border-0" 
          type="button" 
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link 
                to="/dashboard" 
                className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
                onClick={closeNavbar}
              >
                <i className="fas fa-tachometer-alt me-1"></i>
                <span className="d-lg-inline">Dashboard</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/tasks" 
                className={`nav-link ${location.pathname === '/tasks' || location.pathname === '/' ? 'active' : ''}`}
                onClick={closeNavbar}
              >
                <i className="fas fa-list me-1"></i>
                <span className="d-lg-inline">Tasks</span>
              </Link>
            </li>
            <li className="nav-item">
              <Link 
                to="/tasks/new" 
                className={`nav-link ${location.pathname === '/tasks/new' ? 'active' : ''}`}
                onClick={closeNavbar}
              >
                <i className="fas fa-plus me-1"></i>
                <span className="d-lg-inline">New Task</span>
              </Link>
            </li>
            {!isLoggedIn ? (
              <li className="nav-item">
                <Link 
                  to="/auth" 
                  className={`nav-link ${location.pathname === '/auth' ? 'active' : ''}`}
                  onClick={closeNavbar}
                >
                  <i className="fas fa-sign-in-alt me-1"></i>
                  <span className="d-lg-inline">Login</span>
                </Link>
              </li>
            ) : (
              <li className="nav-item">
                <Link 
                  className="nav-link text-warning"
                  onClick={handleLogout}
                >
                  <i className="fas fa-sign-out-alt me-1"></i>
                  <span className="d-lg-inline">Logout</span>
                </Link>
              </li>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
