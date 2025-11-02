import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { server_url } from "../Utils/Script.jsx";
import { useNavigate } from "react-router-dom";

function Signup() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const url = `${server_url}/signup`;
    try {
      const response = await axios.post(url, data);
      const { error, message } = response.data;

      if (error) {
        toast.error(message);
      } else {
        reset();
        toast.success(message);
        setTimeout(() => {
          navigate("/login");
        }, 2000);
      }
    } catch (err) {
      toast.error("An error occurred during signup.");
      console.error(err);
    }
  };

  return (
    <div
      className="d-flex align-items-center justify-content-center vh-100 bg-light"
      style={{
        backgroundImage:
          "linear-gradient(135deg, #e3f2fd 0%, #ffffff 100%)",
      }}
    >
      <div
        className="card shadow-lg border-0 p-4"
        style={{
          width: "420px",
          borderRadius: "15px",
        }}
      >
        <div className="text-center mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5087/5087579.png"
            alt="Signup Icon"
            width="70"
            className="mb-2"
          />
          <h3 className="fw-bold" style={{ color: "#0d6efd" }}>
            Create Account
          </h3>
          <p className="text-muted small">
            Join us and start your plant journey 🌱
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-3">
            <label htmlFor="fullname" className="form-label fw-semibold">
              Full Name
            </label>
            <input
              type="text"
              id="fullname"
              placeholder="Enter your full name"
              {...register("fullname", { required: "Full Name is required" })}
              className="form-control"
            />
            {errors.fullname && (
              <small className="text-danger">{errors.fullname.message}</small>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              {...register("email", { required: "Email is required" })}
              className="form-control"
            />
            {errors.email && (
              <small className="text-danger">{errors.email.message}</small>
            )}
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              {...register("password", { required: "Password is required" })}
              className="form-control"
            />
            {errors.password && (
              <small className="text-danger">{errors.password.message}</small>
            )}
          </div>

          <div className="d-grid mt-4">
            <button
              type="submit"
              className="btn btn-primary btn-lg"
              style={{
                backgroundColor: "#0d6efd",
                border: "none",
                transition: "0.3s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#0b5ed7")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#0d6efd")}
            >
              Create Account
            </button>
          </div>
        </form>

        <div className="text-center mt-3">
          <p className="text-muted">
            Already have an account?{" "}
            <span
              onClick={() => navigate("/login")}
              style={{
                color: "#0d6efd",
                cursor: "pointer",
                fontWeight: "600",
              }}
            >
              Login here
            </span>
          </p>
        </div>

        <div className="text-center mt-2">
          <small className="text-muted">© 2025 Garden Gardener</small>
        </div>
      </div>
    </div>
  );
}

export default Signup;
