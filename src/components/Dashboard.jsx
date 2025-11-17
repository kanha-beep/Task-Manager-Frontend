import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../init/api.js";

export default function Dashboard() {
  const [tasks, setTasks] = useState({ total: 0, done: 0, pending: 0 });
  const token = localStorage.getItem("tokens");
  const getDashboard = async () => {
    const res = await api.get("/tasks/dashboard", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    // console.log("get details for dashboard", res.data);
    setTasks(res.data);
  };
  useEffect(() => {
    getDashboard();
  }, [token]);
  const navigate = useNavigate();
  return (
    <div className="min-vh-100 bg-light">
      <div className="container py-5">
        {/* Header */}
        <div className="text-center mb-5">
          <h1 className="display-4 fw-bold text-primary mb-3">Task Dashboard</h1>
          <p className="lead text-muted">Overview of your task management</p>
        </div>

        {/* Stats Cards */}
        <div className="row g-4 mb-5">
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100 text-center">
              <div className="card-body p-4">
                <div className="bg-primary bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="fas fa-tasks text-primary fs-4"></i>
                </div>
                <h3 className="fw-bold text-primary mb-2">{tasks.totalTasksNumber || 0}</h3>
                <h5 className="card-title text-muted mb-0">Total Tasks</h5>
              </div>
            </div>
          </div>
          
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100 text-center">
              <div className="card-body p-4">
                <div className="bg-success bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="fas fa-check-circle text-success fs-4"></i>
                </div>
                <h3 className="fw-bold text-success mb-2">{tasks.doneTasksNumber || 0}</h3>
                <h5 className="card-title text-muted mb-0">Completed</h5>
              </div>
            </div>
          </div>
          
          <div className="col-12 col-md-6 col-lg-4">
            <div className="card border-0 shadow-sm h-100 text-center">
              <div className="card-body p-4">
                <div className="bg-warning bg-opacity-10 rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{width: '60px', height: '60px'}}>
                  <i className="fas fa-clock text-warning fs-4"></i>
                </div>
                <h3 className="fw-bold text-warning mb-2">{tasks.pendingTasksNumber || 0}</h3>
                <h5 className="card-title text-muted mb-0">Pending</h5>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <button
            className="btn btn-primary btn-lg px-5 py-3 shadow"
            onClick={() => navigate("/tasks")}
          >
            <i className="fas fa-arrow-right me-2"></i>
            View All Tasks
          </button>
        </div>
      </div>
    </div>
  );
}
