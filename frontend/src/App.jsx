import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import UserList from "./pages/UserList";
import UserDetail from "./pages/UserDetail";
import { User, Home } from "lucide-react";
import "./crud.css";

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar">
          <div className="nav-content">
            <div className="nav-brand">
              <User className="nav-icon" />
              <h1 className="nav-title">User Manager</h1>
            </div>

            <Link to="/" className="btn btn-primary nav-btn">
              <Home className="btn-icon" />
              Home
            </Link>
          </div>
        </nav>

        {/* Page Content */}
        <main className="main-content">
          <Routes>
            <Route path="/" element={<UserList />} />
            <Route path="/user/:id" element={<UserDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
