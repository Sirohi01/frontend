import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./sidebar";
import Footer from "./footer";
import BottomNav from "./BottomNav";
import "../../assets/styles/DashboardPage.scss";

interface AppLayoutProps {
  children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="app-layout">
      {/* Header */}
      <Header sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} />

      <div className="layout-body">
        {/* Sidebar */}
        <Sidebar sidebarOpen={sidebarOpen} />

        {/* Main Content */}
        <main className="layout-content">{children}</main>
      </div>

      {/* Footer */}
      <Footer />

      {/* Bottom Navigation (for mobile) */}
      {/* <BottomNav /> */}
    </div>
  );
};

export default AppLayout;
