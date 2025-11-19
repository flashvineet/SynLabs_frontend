import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Mail, Phone, Camera, MapPin, Building } from "lucide-react";

function UserDetail() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const user = state?.user; 

  if (!user) return <p>User not found</p>;

  return (
    <div className="detail-container">
      <button className="back-button" onClick={() => navigate(-1)}>
        ← Back
      </button>

      <div className="detail-card">
        <div className="detail-header">
          <img src={user.picture} className="detail-avatar" alt="profile" />
          <div>
            <h2 className="detail-name">{user.name}</h2>
            <p className="detail-username">@{user.username}</p>
          </div>
        </div>

        <div className="detail-grid">
          {/* Contact */}
          <div>
            <h3 className="detail-section-title">Contact Info</h3>

            <div className="detail-item">
              <Mail className="detail-icon" />
              <div>
                <p className="detail-label">Email</p>
                <p className="detail-value">{user.email}</p>
              </div>
            </div>

            <div className="detail-item">
              <Phone className="detail-icon" />
              <div>
                <p className="detail-label">Phone</p>
                <p className="detail-value">{user.phone}</p>
              </div>
            </div>

            <div className="detail-item">
              <Camera className="detail-icon" />
              <div>
                <p className="detail-label">Website</p>
                <p className="detail-value">{user.website}</p>
              </div>
            </div>
          </div>

          {/* Address */}
          <div>
            <h3 className="detail-section-title">Address</h3>
            <div className="detail-item">
              <MapPin className="detail-icon" />
              <div>
                {user.address.street}
                <br />
                {user.address.city}, {user.address.zipcode}
              </div>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="detail-section-title">Company</h3>

            <div className="detail-item">
              <Building className="detail-icon" />
              <div>
                <p className="detail-company-name">{user.company.name}</p>
                <p className="detail-company-phrase">Providing world-class solutions</p>
                <p className="detail-company-bs">Indian Market Strategy</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default UserDetail;
