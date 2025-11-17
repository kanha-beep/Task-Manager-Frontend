import api from "../init/api.js"
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./AllTasks.css";
export default function Tasks() {
  const token = localStorage.getItem("tokens");
  const navigate = useNavigate();
  const [task, setTask] = useState(null);
  const [image, setImage] = useState("");
  const { id } = useParams();
  //get single task
  const singleTask = async () => {
    const res = await api.get(`/tasks/${id}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    setTask(res.data);
  };
  useEffect(() => {
    singleTask();
  }, []);
  //image
  const handleUpload = async () => {
    const formData = new FormData();
    if (image) formData.append("image", image);
    const res = await api.post(
      `/tasks/${id}/image`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      }
    );
    setImage(res.data.image.filename);
  };
  if (!task)
    return (
      <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
        <div className="text-center">
          <div className="alert alert-warning shadow" role="alert">
            <i className="fas fa-exclamation-triangle fs-1 mb-3"></i>
            <h3>Access Denied</h3>
            <p>You are not the owner of this task or the task doesn't exist.</p>
          </div>
          <button className="btn btn-primary btn-lg" onClick={() => navigate("/tasks")}>
            <i className="fas fa-arrow-left me-2"></i>
            Back to Tasks
          </button>
        </div>
      </div>
    );
    
  return (
    <div className="min-vh-100 bg-light" style={{ paddingTop: "80px" }}>
      <div className="container py-5">
        <div className="row">
          <div className="col-12">
            <div className="card shadow-lg border-0">
              <div className="card-header bg-info text-white py-4">
                <h2 className="mb-0 fw-bold text-center">
                  <i className="fas fa-eye me-2"></i>
                  Task Details
                </h2>
              </div>
              
              <div className="card-body p-0">
                <div className="row g-0">
                  {/* Task Information */}
                  <div className="col-12 col-lg-8">
                    <div className="p-4">
                      <div className="mb-4">
                        <h3 className="text-primary mb-3">
                          <i className="fas fa-tag me-2"></i>
                          {task.name}
                        </h3>
                      </div>
                      
                      <div className="row g-3">
                        <div className="col-12 col-md-6">
                          <div className="border rounded p-3 h-100">
                            <h6 className="text-muted mb-2">
                              <i className="fas fa-user me-2"></i>
                              Owner
                            </h6>
                            <p className="fw-bold mb-0">{task.owner}</p>
                          </div>
                        </div>
                        
                        <div className="col-12 col-md-6">
                          <div className="border rounded p-3 h-100">
                            <h6 className="text-muted mb-2">
                              <i className="fas fa-calendar me-2"></i>
                              Due Date
                            </h6>
                            <p className="fw-bold mb-0">{task.dueDate}</p>
                          </div>
                        </div>
                        
                        <div className="col-12">
                          <div className="border rounded p-3">
                            <h6 className="text-muted mb-2">
                              <i className="fas fa-align-left me-2"></i>
                              Description
                            </h6>
                            <p className="mb-0">{task.desc}</p>
                          </div>
                        </div>
                        
                        {task.level?.name && (
                          <div className="col-12 col-md-6">
                            <div className="border rounded p-3 h-100">
                              <h6 className="text-muted mb-2">
                                <i className="fas fa-layer-group me-2"></i>
                                Practice Level
                              </h6>
                              <p className="fw-bold mb-0">{task.level.name}</p>
                            </div>
                          </div>
                        )}
                        
                        {task.boss?._id && (
                          <div className="col-12 col-md-6">
                            <div className="border rounded p-3 h-100">
                              <h6 className="text-muted mb-2">
                                <i className="fas fa-id-badge me-2"></i>
                                Boss ID
                              </h6>
                              <p className="fw-bold mb-0">{task.boss._id}</p>
                            </div>
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-4">
                        <button
                          className="btn btn-warning btn-lg me-3"
                          onClick={() => navigate(`/tasks/${id}/edit`)}
                        >
                          <i className="fas fa-edit me-2"></i>
                          Edit Task
                        </button>
                      </div>
                    </div>
                  </div>
                  
                  {/* Image Section */}
                  <div className="col-12 col-lg-4 bg-light">
                    <div className="p-4 h-100">
                      <h5 className="mb-3">
                        <i className="fas fa-image me-2"></i>
                        Task Image
                      </h5>
                      
                      {task.image?.filename && (
                        <div className="mb-3">
                          <img
                            src={`http://localhost:3000/tasksUploads/${task.image.filename}`}
                            className="img-fluid rounded shadow-sm"
                            alt="Task"
                            style={{ maxHeight: '200px', width: '100%', objectFit: 'cover' }}
                          />
                        </div>
                      )}
                      
                      <div className="mb-3">
                        <label className="form-label fw-semibold">Upload New Image</label>
                        <input
                          type="file"
                          name="image"
                          onChange={(e) => setImage(e.target.files[0])}
                          className="form-control"
                          accept="image/*"
                        />
                      </div>
                      
                      <button 
                        className="btn btn-success w-100" 
                        onClick={handleUpload}
                        disabled={!image}
                      >
                        <i className="fas fa-upload me-2"></i>
                        Upload Image
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="card-footer bg-white py-3">
                <div className="text-center">
                  <button 
                    onClick={() => navigate("/tasks")} 
                    className="btn btn-outline-primary btn-lg"
                  >
                    <i className="fas fa-arrow-left me-2"></i>
                    Back to All Tasks
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
