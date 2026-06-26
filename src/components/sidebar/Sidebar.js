
import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="sidebar">
      <h4>MAIN</h4>
      <NavLink to="/dashboard" className="menu-item">
       DashBoard
      </NavLink>

      <NavLink to="/analytics" className="menu-item">
        Analytics
      </NavLink>

      <NavLink to="/reports" className="menu-item">
        Reports
      </NavLink>

      <NavLink to="/Transactions" className="menu-item">
        Transactions
      </NavLink>
       <NavLink to="/users" className="menu-item">
       Users
      </NavLink>
       <NavLink to="/invoice" className="menu-item">
        Invoice
      </NavLink>
    </div>
  );
}

export default Sidebar;