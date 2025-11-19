import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Edit, Trash2, Plus, Mail, Phone } from "lucide-react";
import UserForm from "../components/UserForm";

const API_URL = "https://randomuser.me/api/?nat=in&results=20";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const data = await response.json();

      const mapped = data.results.map((u, index) => ({
        id: index + 1,
        name: `${u.name.first} ${u.name.last}`,
        username: u.login.username,
        email: u.email,
        phone: u.phone,
        picture: u.picture.large,
        address: {
          street: u.location.street.name,
          suite: "",
          city: u.location.city,
          zipcode: "000000",
        },
        company: { name: u.location.state },
      }));

      setUsers(mapped);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleCreate = (data) => {
    const newUser = {
      id: crypto.randomUUID(),
      name: data.name,
      username: data.username,
      email: data.email,
      phone: data.phone,
      website: data.website || "N/A",
      picture: "https://i.pravatar.cc/150?u=" + Date.now(),
      address: {
        street: "Local Street",
        suite: "",
        city: "India",
        zipcode: "000000",
      },
      company: { name: "Local Company" },
    };

    setUsers([newUser, ...users]);
    setShowCreateForm(false);
  };

  // updaate
  const handleUpdate = (id, data) => {
    setUsers(
      users.map((u) =>
        u.id === id
          ? {
              ...u,
              ...data,
              picture: u.picture, 
              address: u.address,
              company: u.company,
            }
          : u
      )
    );
    setEditingUser(null);
  };

  // delete
  const handleDelete = (id) => {
    if (!window.confirm("Delete user?")) return;
    setUsers(users.filter((u) => u.id !== id));
  };


  if (loading)
    return (
      <div className="loading-container">
        <p className="loading-text">Loading users...</p>
      </div>
    );

  if (error)
    return (
      <div className="error-container">
        <p className="error-text">{error}</p>
        <button onClick={fetchUsers} className="btn btn-error">
          Try Again
        </button>
      </div>
    );

  return (
    <div>
      <div className="list-header">
        <h2 className="page-title">All Users</h2>

        <button
          className="btn btn-success"
          onClick={() => setShowCreateForm(true)}
        >
          <Plus className="btn-icon" />
          Add User
        </button>
      </div>

    
      {showCreateForm && (
        <UserForm
          title="Create User"
          onSubmit={handleCreate}
          onCancel={() => setShowCreateForm(false)}
        />
      )}

    
      {editingUser && (
        <UserForm
          title="Edit User"
          user={editingUser}
          onSubmit={(data) => handleUpdate(editingUser.id, data)}
          onCancel={() => setEditingUser(null)}
        />
      )}

      <div className="users-grid">
        {users.map((user) => (
          <div className="user-card" key={user.id}>
            <div className="user-header">
              <img src={user.picture} className="user-avatar" alt="avatar" />

              <div className="user-title-section">
                <h3 className="user-name">{user.name}</h3>
                <p className="user-username">@{user.username}</p>
              </div>
            </div>

            <div className="user-info">
              <div className="info-item">
                <Mail className="info-icon" />
                {user.email}
              </div>
              <div className="info-item">
                <Phone className="info-icon" />
                {user.phone}
              </div>
            </div>

            <div className="user-actions">
              <Link
                to={`/user/${user.id}`}
                state={{ user }}
                className="btn btn-view"
              >
                View Details
              </Link>

              <button
                className="btn btn-edit"
                onClick={() => setEditingUser(user)}
              >
                <Edit className="btn-icon-sm" />
              </button>

              <button
                className="btn btn-delete"
                onClick={() => handleDelete(user.id)}
              >
                <Trash2 className="btn-icon-sm" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserList;
