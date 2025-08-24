import React from "react";
import AppLayout from "../../components/layout/AppLayout";

const DashboardPage: React.FC = () => {
  return (
    <AppLayout>
      <div className="welcome-banner">
        <h2>Welcome to Your Dashboard, Raju!</h2>
        <p>Manage your grocery store efficiently with all the tools you need.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">💰</div>
          <div className="stat-info">
            <h3>₹25,648</h3>
            <p>Today's Revenue</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">🛒</div>
          <div className="stat-info">
            <h3>124</h3>
            <p>Today's Orders</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>42</h3>
            <p>Low Stock Items</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">👥</div>
          <div className="stat-info">
            <h3>56</h3>
            <p>New Customers</p>
          </div>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="recent-orders">
        <h3>Recent Orders</h3>
        <table>
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Customer</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>#ORD-001</td>
              <td>Rahul Sharma</td>
              <td>₹1,250</td>
              <td>
                <span className="status delivered">Delivered</span>
              </td>
            </tr>
            <tr>
              <td>#ORD-002</td>
              <td>Priya Singh</td>
              <td>₹2,180</td>
              <td>
                <span className="status processing">Processing</span>
              </td>
            </tr>
            <tr>
              <td>#ORD-003</td>
              <td>Vikram Patel</td>
              <td>₹850</td>
              <td>
                <span className="status pending">Pending</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </AppLayout>
  );
};

export default DashboardPage;
