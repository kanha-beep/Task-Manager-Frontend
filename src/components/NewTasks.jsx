import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../init/api.js";

export default function NewTasks() {
  const [priorityLevel, setPriorityLevel] = useState("");
  const token = localStorage.getItem("tokens");
  const navigate = useNavigate();
  const [tasks, setTasks] = useState({
    name: "",
    dueDate: "",
    desc: "",
    owner: "",
    priority: priorityLevel,
  });
  const handleChange = (e) => {
    setTasks((p) => ({ ...p, [e.target.name]: e.target.value }));
  };
  //new tasks
  const handleNewTasks = async (e) => {
    e.preventDefault();
    // console.log("data for tasks is ready to send to axios", tasks);
    try {
      const res = await api.post("/tasks/new", tasks, {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("data recd from axios backend", res.data);
      navigate("/tasks");
    } catch (e) {
      if (e.response.status === 400) return console.log(e.response.data);
      // const errors = error.config;
      // console.log("url", errors.url);
      // console.log("method", errors.method);
      // console.log("headers", errors.headers);
      // console.log("data", errors.data);
    }
  };
  return (
    <div className="min-vh-100 bg-light" style={{ paddingTop: "80px" }}>
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="card shadow-lg border-0">
              <div className="card-header bg-primary text-white text-center py-4">
                <h2 className="mb-0 fw-bold">
                  <i className="fas fa-plus-circle me-2"></i>
                  Create New Task
                </h2>
              </div>
              
              <div className="card-body p-4">
                <form onSubmit={handleNewTasks}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-tag me-2 text-primary"></i>
                      Task Name
                    </label>
                    <input
                      type="text"
                      value={tasks.name}
                      placeholder="Enter task name"
                      onChange={handleChange}
                      name="name"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-align-left me-2 text-primary"></i>
                      Description
                    </label>
                    <textarea
                      value={tasks.desc}
                      placeholder="Enter task description"
                      onChange={handleChange}
                      name="desc"
                      className="form-control"
                      rows="3"
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-user me-2 text-primary"></i>
                      Owner
                    </label>
                    <input
                      type="text"
                      value={tasks.owner}
                      placeholder="Enter task owner"
                      onChange={handleChange}
                      name="owner"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>
                  
                  <div className="mb-3">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-calendar me-2 text-primary"></i>
                      Due Date
                    </label>
                    <input
                      type="date"
                      value={tasks.dueDate}
                      onChange={handleChange}
                      name="dueDate"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>
                  
                  <div className="mb-4">
                    <label className="form-label fw-semibold">
                      <i className="fas fa-exclamation-triangle me-2 text-primary"></i>
                      Priority Level
                    </label>
                    <select
                      value={priorityLevel}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPriorityLevel(val);
                        setTasks((p) => ({ ...p, priority: val }));
                      }}
                      className="form-select form-select-lg"
                      required
                    >
                      <option value="">Select Priority Level</option>
                      <option value="easy">🟢 Easy</option>
                      <option value="medium">🟡 Medium</option>
                      <option value="hard">🔴 Hard</option>
                    </select>
                  </div>
                  
                  <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-primary btn-lg">
                      <i className="fas fa-save me-2"></i>
                      Create Task
                    </button>
                    <button
                      type="button"
                      onClick={() => navigate("/tasks")}
                      className="btn btn-outline-secondary btn-lg"
                    >
                      <i className="fas fa-arrow-left me-2"></i>
                      Back to Tasks
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

