import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiUserPlus,
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiPhone,
} from "react-icons/fi";
import apiClient from "../api/apiClient";

const Register = () => {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    role: "USER",
    // Trainer-specific fields
    specialties: [],
    experience: "",
    location: "",
    availability: [],
    bio: "",
  });

  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState({
    isValid: false,
    score: 0,
    feedback: []
  });

  const handleChange = (e) => {
  const { name, value } = e.target;

  if (name === "confirmPassword") {
    setConfirmPassword(value);
  } else {
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Validate password strength when password changes
    if (name === "password") {
      const validation = validatePassword(value);
      setPasswordStrength(validation);
    }
  }
};


  const validatePassword = (password) => {
  const feedback = [];
  let score = 0;

  // Check length
  if (password.length >= 8) {
    score += 1;
  } else {
    feedback.push("At least 8 characters");
  }

  // Check uppercase
  if (/[A-Z]/.test(password)) {
    score += 1;
  } else {
    feedback.push("At least one uppercase letter");
  }

  // Check lowercase
  if (/[a-z]/.test(password)) {
    score += 1;
  } else {
    feedback.push("At least one lowercase letter");
  }

  // Check numbers
  if (/\d/.test(password)) {
    score += 1;
  } else {
    feedback.push("At least one number");
  }

  // Check special characters
  if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    score += 1;
  } else {
    feedback.push("At least one special character (!@#$%^&*)");
  }

  const isValid = score >= 4; // Require at least 4 out of 5 criteria

  return {
    isValid,
    score,
    feedback
  };
};


  const togglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword((prev) => !prev);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    if (form.password !== confirmPassword) {
      setMessage("Password and Confirm Password do not match.");
      setLoading(false);
      return;
    }

    // Validate trainer-specific fields if role is TRAINER
    if (form.role === "TRAINER") {
      if (!form.location || form.location.trim() === "") {
        setMessage("Location is required for trainers.");
        setLoading(false);
        return;
      }
      if (form.specialties.length === 0) {
        setMessage("At least one specialty is required for trainers.");
        setLoading(false);
        return;
      }
    }

    try {
      // Prepare the data to send
      const registrationData = {
        name: form.name,
        email: form.email,
        phone: form.phone,
        password: form.password,
        role: form.role,
      };

      // Add trainer-specific fields if role is TRAINER
      if (form.role === "TRAINER") {
        registrationData.specialties = form.specialties;
        registrationData.experience = form.experience ? parseInt(form.experience) : 0;
        registrationData.location = form.location;
        registrationData.availability = form.availability;
        registrationData.bio = form.bio;
      }

      await apiClient.post("/auth/register", registrationData);
      setMessage("Registration successful! Redirecting to login...");
      setTimeout(() => {
        navigate("/");
      }, 2000);
    } catch (err) {
      console.error("Registration error:", err);
      const errorMsg = err?.response?.data?.message || err?.message || "Registration failed";
      setMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-title">
          <FiUserPlus className="auth-title-icon" />
          <h2>Create account</h2>
          <p className="auth-subtitle">Start your Wellnest journey</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="input-group">
            <FiUser className="input-icon" />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={form.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FiMail className="input-icon" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <FiPhone className="input-icon" />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number (Optional)"
              value={form.phone}
              onChange={handleChange}
            />
          </div>

          <div className="input-group password-group">
            <FiLock className="input-icon" />
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="eye-btn"
              onClick={togglePasswordVisibility}
            >
              {showPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>
                    {/* Password Strength Indicator */}
          {form.password && (
            <div style={{ marginTop: "8px", marginBottom: "8px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                <span style={{ fontSize: "12px", color: "#9ca3af" }}>Password Strength:</span>
                <div style={{ display: "flex", gap: "2px" }}>
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      style={{
                        width: "20px",
                        height: "4px",
                        borderRadius: "2px",
                        backgroundColor: level <= passwordStrength.score 
                          ? passwordStrength.score <= 2 ? "#ef4444" 
                          : passwordStrength.score <= 3 ? "#f59e0b" 
                          : "#22c55e"
                          : "#374151"
                      }}
                    />
                  ))}
                </div>
                <span style={{ 
                  fontSize: "11px", 
                  color: passwordStrength.isValid ? "#22c55e" : "#ef4444",
                  fontWeight: "500"
                }}>
                  {passwordStrength.score <= 2 ? "Weak" 
                   : passwordStrength.score <= 3 ? "Medium" 
                   : "Strong"}
                </span>
              </div>
              
              {passwordStrength.feedback.length > 0 && (
                <div style={{ fontSize: "11px", color: "#ef4444" }}>
                  Missing: {passwordStrength.feedback.join(", ")}
                </div>
              )}
            </div>
          )}

          <div className="input-group password-group">
            <FiLock className="input-icon" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={handleChange}
              required
            />
            <button
              type="button"
              className="eye-btn"
              onClick={toggleConfirmPasswordVisibility}
            >
              {showConfirmPassword ? <FiEyeOff /> : <FiEye />}
            </button>
          </div>

          <div className="role-row">
            <label>Role:</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="role-select"
            >
              <option value="USER">User</option>
              <option value="TRAINER">Trainer</option>
            </select>
          </div>

          {/* Trainer-specific fields */}
          {form.role === "TRAINER" && (
            <div className="trainer-fields" style={{ 
              marginTop: "16px", 
              padding: "16px", 
              backgroundColor: "#f8fafc", 
              borderRadius: "8px",
              border: "1px solid #e2e8f0"
            }}>
              <h4 style={{ margin: "0 0 16px 0", color: "#374151", fontSize: "14px" }}>
                Trainer Information
              </h4>

              <div className="input-group">
                <input
                  type="text"
                  name="location"
                  placeholder="Location (e.g., New York, Online)"
                  value={form.location}
                  onChange={handleChange}
                />
              </div>

              <div className="input-group">
                <input
                  type="number"
                  name="experience"
                  placeholder="Years of Experience"
                  value={form.experience}
                  onChange={handleChange}
                  min="0"
                />
              </div>

              <div className="input-group">
                <input
                  type="text"
                  name="specialties"
                  placeholder="Specialties (comma-separated, e.g., Yoga, Weight Loss)"
                  value={form.specialties.join(", ")}
                  onChange={(e) => {
                    const specialtiesArray = e.target.value.split(",").map(s => s.trim()).filter(s => s);
                    setForm(prev => ({ ...prev, specialties: specialtiesArray }));
                  }}
                />
              </div>

              <div className="input-group">
                <input
                  type="text"
                  name="availability"
                  placeholder="Available Days (comma-separated, e.g., Mon, Wed, Fri)"
                  value={form.availability.join(", ")}
                  onChange={(e) => {
                    const availabilityArray = e.target.value.split(",").map(s => s.trim()).filter(s => s);
                    setForm(prev => ({ ...prev, availability: availabilityArray }));
                  }}
                />
              </div>

              <div className="input-group">
                <textarea
                  name="bio"
                  placeholder="Brief bio describing your training philosophy and experience"
                  value={form.bio}
                  onChange={handleChange}
                  rows="3"
                  style={{
                    width: "100%",
                    padding: "12px",
                    border: "1px solid #d1d5db",
                    borderRadius: "8px",
                    fontSize: "14px",
                    fontFamily: "inherit",
                    resize: "vertical"
                  }}
                />
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="primary-btn" 
            disabled={loading || (form.password && !passwordStrength.isValid)}
            style={{
              opacity: (loading || (form.password && !passwordStrength.isValid)) ? 0.6 : 1
            }}
          >
            {loading ? "Creating..." : "Register"}
          </button>

        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-toggle">
          Already have an account? <Link to="/">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
