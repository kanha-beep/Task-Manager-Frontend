import api from "../init/api.js";
import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
// import "./AllTasks.css";
export default function AllTasks() {
  const token = localStorage.getItem("tokens");
  const location = useLocation();
  const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [alertMsg, setAlertMsg] = useState(location?.state?.msg || "");
  const [alert, setAlert] = useState(location?.state?.alert || "danger");
  const [searchTasks, setSearchTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [sort, setSort] = useState("date");
  const [pager, setPager] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [countPage, setCountPage] = useState(1);
  //handle search
  const handleSearch = () => {
    setPager(pager); // start from first page
    setAppliedSearch(search);
    getTasks(); // fetch tasks from backend with search query
    tasks.filter((t) => {
      return t.name
        .toString()
        .toLowerCase()
        .includes(appliedSearch.toString().toLowerCase());
    });
  };
  //alert message
  useEffect(() => {
    if (location.state?.msg) {
      setAlertMsg(location.state.msg);
      setAlert(location.state.alert || "danger");
      // Clear the state from history so reload won't show alert again
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);
  // all tasks
  const getTasks = async () => {
    try {
      const res = await api.get(
        `/tasks?pager=${pager}&sort=${sort}&search=${appliedSearch}&filter=${filter}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setCountPage(res.data.pager);
      setTasks(res.data.tasks);
      setTotalPages(res.data.totalPagesPerPage);
      console.log("all tasks to render", res.data.tasks);
    } catch (error) {
      // const errors = error.config;
      // console.log("url", errors.url);
      // console.log("method", errors.method);
      // console.log("headers", errors.headers);
      setAlertMsg(error.response?.data?.message);
      console.log("error:", error.response.data);
    }
  };
  //all tasks
  useEffect(() => {
    getTasks();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pager, filter, totalPages, countPage, appliedSearch, sort]);
  //delete
  const handleDelete = async (i) => {
    try {
      const res = await api.delete(`/tasks/${i}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      console.log("task to delete", res.data);
      setSearchTasks(searchTasks.filter((t) => t._id !== i));
      setTasks(tasks.filter((task) => task._id !== i));
    } catch (e) {
      console.log("delete error", e.response.data.message);
      setAlertMsg(e.response.data.message);
    }
  };
  //done
  const handleDone = async (i) => {
    const task = tasks.find((t) => t._id === i);
    const res = await api.patch(`/tasks/${i}`, {
      completed: !task.completed,
    });
    console.log("sending req.body");
    //below is object of single task
    console.log("task to mark as complete", res.data);
    setTasks((p) =>
      p.map((task) =>
        task._id === i ? { ...task, completed: res.data.completed } : task
      )
    );
    setSearchTasks((p) =>
      p.map((task) =>
        task._id === i ? { ...task, completed: res.data.completed } : task
      )
    );
  };
  //practice check
  const handlePractice = async (i) => {
    try {
      const task = tasks.find((t) => t._id === i);
      const res = await api.patch(`/tasks/${i}`, {
        check: !task.check,
      });
      setTasks((p) =>
        p.map((t) => (t._id === i ? { ...t, check: res.data.check } : t))
      );
    } catch (e) {
      console.log("error frontend", e.res);
    }
  };
  return (
    <div className="min-vh-100 bg-light" style={{ paddingTop: "80px" }}>
      <div className="container py-4">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="display-4 fw-bold text-primary mb-2">
            <i className="fas fa-tasks me-3"></i>
            Task Manager
          </h1>
          <p className="lead text-muted">Manage and organize your tasks efficiently</p>
        </div>
        
        {/* Alert Message */}
        {alertMsg && alertMsg !== "" && (
          <div className="row justify-content-center mb-4">
            <div className="col-12 col-lg-8">
              <div className={`alert alert-${alert} alert-dismissible fade show`} role="alert">
                <i className={`fas ${alert === 'success' ? 'fa-check-circle' : 'fa-exclamation-triangle'} me-2`}></i>
                {alertMsg}
                <button type="button" className="btn-close" onClick={() => setAlertMsg("")}></button>
              </div>
            </div>
          </div>
        )}

        {/* Search and Create Section */}
        <div className="row mb-4">
          <div className="col-12 col-md-8 col-lg-6 mx-auto">
            <div className="card shadow-sm border-0">
              <div className="card-body p-4">
                <div className="row g-3">
                  <div className="col-12 col-md-8">
                    <div className="input-group input-group-lg">
                      <span className="input-group-text bg-primary text-white border-0">
                        <i className="fas fa-search"></i>
                      </span>
                      <input
                        type="text"
                        className="form-control border-0"
                        placeholder="Search tasks..."
                        name="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                      <button
                        onClick={handleSearch}
                        className="btn btn-primary btn-lg"
                      >
                        Search
                      </button>
                    </div>
                  </div>
                  <div className="col-12 col-md-4">
                    <Link to="/tasks/new" className="btn btn-success btn-lg w-100 text-decoration-none">
                      <i className="fas fa-plus me-2"></i>
                      New Task
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* Filter Buttons */}
        <div className="row mb-4">
          <div className="col-12">
            <div className="card shadow-sm border-0">
              <div className="card-body p-3">
                <h6 className="card-title mb-3">
                  <i className="fas fa-filter me-2"></i>
                  Filter Tasks
                </h6>
                <div className="d-flex flex-wrap gap-2">
                  <button
                    disabled={filter === "all"}
                    onClick={() => setFilter("all")}
                    className={`btn ${filter === "all" ? 'btn-primary' : 'btn-outline-primary'}`}
                  >
                    <i className="fas fa-list me-1"></i>
                    All Tasks
                  </button>
                  <button
                    disabled={filter === "done"}
                    onClick={() => setFilter("done")}
                    className={`btn ${filter === "done" ? 'btn-success' : 'btn-outline-success'}`}
                  >
                    <i className="fas fa-check me-1"></i>
                    Done
                  </button>
                  <button
                    disabled={filter === "pending"}
                    onClick={() => setFilter("pending")}
                    className={`btn ${filter === "pending" ? 'btn-warning' : 'btn-outline-warning'}`}
                  >
                    <i className="fas fa-clock me-1"></i>
                    Pending
                  </button>
                  <button
                    disabled={filter === "practice"}
                    onClick={() => setFilter("practice")}
                    className={`btn ${filter === "practice" ? 'btn-info' : 'btn-outline-info'}`}
                  >
                    <i className="fas fa-dumbbell me-1"></i>
                    Practice
                  </button>
                  <button
                    disabled={filter === "dueDate"}
                    onClick={() => setFilter("dueDate")}
                    className={`btn ${filter === "dueDate" ? 'btn-danger' : 'btn-outline-danger'}`}
                  >
                    <i className="fas fa-calendar-alt me-1"></i>
                    Due Date
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pagination and Sort Controls */}
        <div className="row mb-4">
          <div className="col-12 col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-body p-3">
                <h6 className="card-title mb-3">
                  <i className="fas fa-sort me-2"></i>
                  Sort By
                </h6>
                <select 
                  value={sort} 
                  onChange={(e) => setSort(e.target.value)}
                  className="form-select"
                >
                  <option value="title">📝 Title</option>
                  <option value="date">📅 Date</option>
                </select>
              </div>
            </div>
          </div>
          
          <div className="col-12 col-md-6">
            <div className="card shadow-sm border-0">
              <div className="card-body p-3">
                <h6 className="card-title mb-3">
                  <i className="fas fa-list-ol me-2"></i>
                  Pagination
                </h6>
                <div className="d-flex align-items-center justify-content-between">
                  <button
                    disabled={pager <= 1}
                    onClick={() => setPager(pager - 1)}
                    className="btn btn-outline-primary"
                  >
                    <i className="fas fa-chevron-left me-1"></i>
                    Previous
                  </button>
                  
                  <span className="badge bg-primary fs-6">
                    {countPage} / {totalPages}
                  </span>
                  
                  <button
                    disabled={pager >= totalPages}
                    onClick={() => setPager(pager + 1)}
                    className="btn btn-outline-primary"
                  >
                    Next
                    <i className="fas fa-chevron-right ms-1"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tasks Grid */}
        {tasks.length === 0 ? (
          <div className="text-center py-5">
            <div className="card shadow-sm border-0">
              <div className="card-body p-5">
                <i className="fas fa-inbox fs-1 text-muted mb-3"></i>
                <h4 className="text-muted">No Tasks Found</h4>
                <p className="text-muted">Create your first task to get started!</p>
                <Link to="/tasks/new" className="btn btn-primary btn-lg">
                  <i className="fas fa-plus me-2"></i>
                  Create Task
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="row g-4 mb-4">
            {tasks.map((task) => (
              <div key={task._id} className="col-12 col-md-6 col-lg-4">
                <div className="card h-100 shadow-sm border-0">
                  <div className="card-header bg-white border-0 pb-0">
                    <div className="d-flex justify-content-between align-items-start">
                      <h5 className="card-title text-primary mb-2">
                        <i className="fas fa-tag me-2"></i>
                        {task.name}
                      </h5>
                      <span className={`badge ${task.completed ? 'bg-success' : 'bg-warning'}`}>
                        {task.completed ? 'Done' : 'Pending'}
                      </span>
                    </div>
                  </div>
                  
                  <div className="card-body">
                    <p className="card-text text-muted mb-3">{task.desc}</p>
                    
                    <div className="mb-3">
                      <small className="text-muted">
                        <i className="fas fa-user me-1"></i>
                        Owner: <strong>{task.owner}</strong>
                      </small>
                    </div>
                    
                    <div className="mb-3">
                      <small className="text-muted">
                        <i className="fas fa-calendar me-1"></i>
                        Due: <strong>{task.dueDate}</strong>
                      </small>
                    </div>
                    
                    <div className="form-check mb-3">
                      <input
                        type="checkbox"
                        className="form-check-input"
                        checked={task.check}
                        onChange={() => handlePractice(task._id)}
                        id={`practice-${task._id}`}
                      />
                      <label className="form-check-label" htmlFor={`practice-${task._id}`}>
                        Practice Task
                      </label>
                    </div>
                  </div>
                  
                  <div className="card-footer bg-white border-0">
                    <div className="d-grid gap-2">
                      <div className="btn-group" role="group">
                        <button
                          onClick={() => navigate(`/tasks/${task._id}`)}
                          className="btn btn-outline-primary"
                        >
                          <i className="fas fa-eye me-1"></i>
                          View
                        </button>
                        <button
                          onClick={() => handleDone(task._id)}
                          className={`btn ${task.completed ? 'btn-warning' : 'btn-success'}`}
                        >
                          <i className={`fas ${task.completed ? 'fa-undo' : 'fa-check'} me-1`}></i>
                          {task.completed ? 'Undo' : 'Complete'}
                        </button>
                        <button
                          onClick={() => handleDelete(task._id)}
                          className="btn btn-outline-danger"
                        >
                          <i className="fas fa-trash me-1"></i>
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
        
        {/* Footer Navigation */}
        <div className="text-center mt-5">
          <button
            className="btn btn-outline-secondary btn-lg"
            onClick={() => navigate("/dashboard")}
          >
            <i className="fas fa-tachometer-alt me-2"></i>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
