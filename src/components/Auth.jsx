import api from "../init/api.js";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Auth({setIsLoggedIn }) {
  const [isPage, setIsPage] = useState(true);
  const url = isPage ? "login" : "signup";
  const [data, setData] = useState({ username: "", password: "", email: "" });
  const [alertMsg, setAlertMsg] = useState("");
  const [alert, setAlert] = useState("");
  const navigate = useNavigate();
  const handleChange = (e) => {
    const { name, value } = e.target;
    setData((prev) => ({ ...prev, [name]: value }));
  };
  const handleSubmitRegistration = async (e) => {
    e.preventDefault();
    //login
    if (isPage) {
      try {
        // console.log("data ready for login", data);

        const res = await api.post(`/tasks/auth/${url}`, data);
        //got token
        setIsLoggedIn(true);
        console.log("login role", res.data);
        return navigate("/dashboard");
      } catch (e) {
        if (e.response.status === 401) return console.log(e.response.data);
        if (e.response.status === 402) {
          return console.log(e.response.data);
        }
        if (e.response.status === 403) {
          setIsPage(false);
          return console.log(e.response.data);
        }
        if (e.response.status === 404) return console.log(e.response.data);
        if (e.response.status === 405) {
          setIsPage(true);
          return console.log(e.response.data);
        }
        setIsLoggedIn(false);
      }
      //sign up
    } else
      try {
        console.log("data ready for sign up", data);
        const res = await api.post(`/tasks/auth/${url}`, data);
        console.log("data executed for sign up", res.data);
        setData({ username: "", password: "" });
        // setMsg("User registered Successfully")
        setAlert("success");
        setIsLoggedIn(true);
        return setIsPage(true);
      } catch (e) {
        if (e.response.status === 401) return console.log(e.response.data);
        if (e.response.status === 402) {
          setIsPage(true);
          return console.log(e.response.data);
        }
        if (e.response.status === 403) return console.log(e.response.data);
        setIsLoggedIn(false);
      }
  };
  return (
    <div className="min-vh-100 bg-light d-flex align-items-center">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6 col-xl-5">
            <div className="card shadow-lg border-0">
              <div className="card-body p-5">
                {/* Alert Message */}
                {alertMsg && (
                  <div
                    className={`alert alert-${alert} alert-dismissible fade show`}
                    role="alert"
                  >
                    {alertMsg}
                    <button
                      type="button"
                      className="btn-close"
                      onClick={() => setAlertMsg("")}
                    ></button>
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-primary mb-2">
                    {isPage ? "Welcome Back" : "Create Account"}
                  </h2>
                  <p className="text-muted">
                    {isPage ? "Sign in to your account" : "Join us today"}
                  </p>
                </div>

                {/* Toggle Buttons */}
                <div className="btn-group w-100 mb-4" role="group">
                  <button
                    type="button"
                    className={`btn ${
                      isPage ? "btn-primary" : "btn-outline-primary"
                    }`}
                    onClick={() => setIsPage(true)}
                  >
                    Login
                  </button>
                  <button
                    type="button"
                    className={`btn ${
                      !isPage ? "btn-primary" : "btn-outline-primary"
                    }`}
                    onClick={() => setIsPage(false)}
                  >
                    Sign Up
                  </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmitRegistration}>
                  <div className="mb-3">
                    <label className="form-label fw-semibold">Username</label>
                    <input
                      type="text"
                      value={data.username}
                      placeholder="Enter your username"
                      onChange={handleChange}
                      name="username"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  {!isPage && (
                    <div className="mb-3">
                      <label className="form-label fw-semibold">Email</label>
                      <input
                        type="email"
                        value={data.email}
                        placeholder="Enter your email"
                        onChange={handleChange}
                        name="email"
                        className="form-control form-control-lg"
                        required
                      />
                    </div>
                  )}

                  <div className="mb-4">
                    <label className="form-label fw-semibold">Password</label>
                    <input
                      type="password"
                      value={data.password}
                      placeholder="Enter your password"
                      onChange={handleChange}
                      name="password"
                      className="form-control form-control-lg"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg w-100 mb-3"
                  >
                    {isPage ? "Sign In" : "Create Account"}
                  </button>
                </form>

                <div className="text-center">
                  <small className="text-muted">
                    {isPage
                      ? "Don't have an account? "
                      : "Already have an account? "}
                    <button
                      type="button"
                      className="btn btn-link p-0 text-decoration-none"
                      onClick={() => setIsPage(!isPage)}
                    >
                      {isPage ? "Sign up here" : "Login here"}
                    </button>
                  </small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
