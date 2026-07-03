import { NavLink, useNavigate } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ title }) {
  const navigate = useNavigate();

  const role = localStorage.getItem("role");

  const logout = () => {
  const role = localStorage.getItem("role");

  localStorage.clear();

  if (role === "hospital-admin") {
    navigate("/hospital-admin");
  } else {
    navigate("/platform-admin");
  }
};

  return (
    <div className="sidebar">
      <h1>EMR</h1>
      <h3>{title}</h3>

      <div className="sidebar-links">
        {role === "platform-admin" && (
          <>
            <NavLink to="/platform-dashboard">Dashboard</NavLink>
            <NavLink to="/create-hospital">Create Hospital</NavLink>
            <NavLink to="/create-hospital-admin">
              Create Hospital Admin
            </NavLink>
            <NavLink to="/view-hospitals">View Hospitals</NavLink>
            <NavLink to="/view-hospital-admins">
              View Hospital Admins
            </NavLink>
          </>
        )}

        {role === "hospital-admin" && (
          <>
            <NavLink to="/hospital-dashboard">Dashboard</NavLink>
            <NavLink to="/create-doctor">Create Doctor</NavLink>
            <NavLink to="/view-doctors">View Doctors</NavLink>
            <NavLink to="/delete-doctors">Delete Doctors</NavLink>
          </>
        )}
      </div>

      <button className="logout-btn" onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default Sidebar;