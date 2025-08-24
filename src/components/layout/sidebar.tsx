import React from "react";

interface SidebarProps {
  sidebarOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen }) => {
  return (
    <aside className={`dashboard-sidebar ${sidebarOpen ? "open" : "closed"}`}>
      <nav className="sidebar-nav">
        <ul>
          <li className="nav-item active">
            <span>🏠</span>
            <span>Dashboard</span>
          </li>
          <li className="nav-item">
            <span>🛒</span>
            <span>Products</span>
          </li>
          <li className="nav-item">
            <span>📦</span>
            <span>Inventory</span>
          </li>
          <li className="nav-item">
            <span>📊</span>
            <span>Sales Report</span>
          </li>
          <li className="nav-item">
            <span>👥</span>
            <span>Customers</span>
          </li>
          <li className="nav-item">
            <span>⚙️</span>
            <span>Settings</span>
          </li>
        </ul>
      </nav>
    </aside>
  );
};

export default Sidebar;
