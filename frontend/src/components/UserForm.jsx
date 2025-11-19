import React, { useState } from "react";
import { X } from "lucide-react";

function UserForm({ user, onSubmit, onCancel, title }) {
  const [formData, setFormData] = useState({
    name: user?.name || "",
    username: user?.username || "",
    email: user?.email || "",
    phone: user?.phone || "",
    website: user?.website || "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = () => {
    if (!formData.name.trim() || !formData.email.trim()) {
      alert("Name and Email are required!");
      return;
    }

    onSubmit({
      name: formData.name,
      username: formData.username || "user",
      email: formData.email,
      phone: formData.phone || "N/A",
      website: formData.website || "N/A",
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        {/* Header */}
        <div className="modal-header">
          <h3 className="modal-title">{title}</h3>
          <button onClick={onCancel} className="modal-close">
            <X className="close-icon" />
          </button>
        </div>

        {/* Form */}
        <div className="form-container">
          <div className="form-fields">

            {/* Full Name */}
            <div className="form-group">
              <label className="form-label">
                Full Name <span className="required">*</span>
              </label>
              <input
                type="text"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleChange}
                placeholder="full name"
              />
            </div>

            {/* Username */}
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                type="text"
                name="username"
                className="form-input"
                value={formData.username}
                onChange={handleChange}
                placeholder="name123"
              />
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label">
                Email <span className="required">*</span>
              </label>
              <input
                type="email"
                name="email"
                className="form-input"
                value={formData.email}
                onChange={handleChange}
                placeholder="name@example.com"
              />
            </div>

            {/* Phone */}
            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="text"
                name="phone"
                className="form-input"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
              />
            </div>

            {/* Website */}
            <div className="form-group">
              <label className="form-label">Website</label>
              <input
                type="text"
                name="website"
                className="form-input"
                value={formData.website}
                onChange={handleChange}
                placeholder="myportfolio.com"
              />
            </div>

          </div>

          {/* Action Buttons */}
          <div className="form-actions">
            <button className="btn btn-primary btn-full" onClick={handleSubmit}>
              {user ? "Update User" : "Create User"}
            </button>

            <button className="btn btn-secondary btn-full" onClick={onCancel}>
              Cancel
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default UserForm;
