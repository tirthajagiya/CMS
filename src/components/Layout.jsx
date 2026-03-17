import { Outlet, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Layout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <div
        className="bg-white border-end d-flex flex-column"
        style={{ width: 220, position: "fixed", top: 0, bottom: 0, left: 0 }}
      >
        <div className="p-3 border-bottom fw-bold fs-6">Clinic Management System</div>

        <nav className="flex-grow-1 p-2">
          <ul className="nav flex-column gap-1">
            <li><Link className="nav-link text-dark" to="/admin">Dashboard</Link></li>
            <li><Link className="nav-link text-dark" to="/admin/users">Users</Link></li>
            <li><Link className="nav-link text-dark" to="/admin/create-user">Create User</Link></li>
          </ul>
        </nav>


      </div>

      <div style={{ marginLeft: 220, flex: 1 }}>
        <nav className="navbar navbar-expand-lg navbar-light bg-light border-bottom">
          <div className="container-fluid">
            <span className="navbar-brand">CMS</span>
            <div className="d-flex align-items-center gap-3">
              <span>{user?.name} ({user?.role})</span>
              <button className="btn btn-danger btn-sm" onClick={handleLogout}>Logout</button>
            </div>
          </div>
        </nav>

        <div className="p-4">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;
