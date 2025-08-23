    import React from 'react';
    import '../../assets/styles/Dashboard.scss';

    interface DashboardContentProps {
    activePage: string;
    }

    const DashboardContent: React.FC<DashboardContentProps> = ({ activePage }) => {
    const storeStats = {
        dailyRevenue: '₹8,542',
        totalOrders: 47,
        lowStockItems: 12,
        newCustomers: 8
    };

    const recentOrders = [
        { id: '#PK-1001', customer: 'Ramesh Kumar', amount: '₹1,250', status: 'Delivered' },
        { id: '#PK-1002', customer: 'Sita Devi', amount: '₹850', status: 'Processing' },
        { id: '#PK-1003', customer: 'Amit Singh', amount: '₹2,180', status: 'Pending' },
        { id: '#PK-1004', customer: 'Priya Sharma', amount: '₹1,025', status: 'Delivered' }
    ];

    const lowStockItems = [
        { name: 'Aashirvaad Atta (5kg)', stock: 'Only 2 left' },
        { name: 'Fortune Oil (1L)', stock: 'Only 5 left' },
        { name: 'Dairy Milk Chocolate', stock: 'Only 3 left' }
    ];

    const quickActions = [
        { icon: '➕', text: 'New Sale' },
        { icon: '📦', text: 'Add Stock' },
        { icon: '👥', text: 'Add Customer' },
        { icon: '🧾', text: 'Create Bill' },
        { icon: '📊', text: 'Daily Report' },
        { icon: '🖨️', text: 'Print Labels' }
    ];

    if (activePage !== 'dashboard') {
        return (
        <main className="dashboard-main">
            <div className="page-header">
            <h2>{activePage.charAt(0).toUpperCase() + activePage.slice(1)}</h2>
            <p>This page is under development</p>
            </div>
            <div className="placeholder-content">
            <div className="placeholder-card">
                <div className="placeholder-icon">🚧</div>
                <h3>Coming Soon</h3>
                <p>The {activePage} section is currently being developed.</p>
            </div>
            </div>
        </main>
        );
    }

    return (
        <main className="dashboard-main">
        <div className="page-header">
            <h2>Dashboard</h2>
            <p>Welcome to Pramod Kirana Store management system</p>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
            <div className="stat-card revenue">
            <div className="stat-content">
                <div className="stat-icon">₹</div>
                <div className="stat-info">
                <h3>{storeStats.dailyRevenue}</h3>
                <p>Today's Revenue</p>
                </div>
            </div>
            <div className="stat-trend">
                <span className="trend-up">↑ 12%</span>
            </div>
            </div>
            
            <div className="stat-card orders">
            <div className="stat-content">
                <div className="stat-icon">🛒</div>
                <div className="stat-info">
                <h3>{storeStats.totalOrders}</h3>
                <p>Today's Orders</p>
                </div>
            </div>
            <div className="stat-trend">
                <span className="trend-up">↑ 8%</span>
            </div>
            </div>
            
            <div className="stat-card inventory">
            <div className="stat-content">
                <div className="stat-icon">📦</div>
                <div className="stat-info">
                <h3>{storeStats.lowStockItems}</h3>
                <p>Low Stock Items</p>
                </div>
            </div>
            <div className="stat-trend">
                <span className="trend-down">↓ 3%</span>
            </div>
            </div>
            
            <div className="stat-card customers">
            <div className="stat-content">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                <h3>{storeStats.newCustomers}</h3>
                <p>New Customers</p>
                </div>
            </div>
            <div className="stat-trend">
                <span className="trend-up">↑ 5%</span>
            </div>
            </div>
        </div>

        {/* Recent Orders and Quick Actions */}
        <div className="dashboard-grid">
            <div className="recent-orders">
            <div className="card-header">
                <h3>Recent Orders</h3>
                <button className="view-all-btn">View All</button>
            </div>
            <div className="orders-list">
                {recentOrders.map((order, index) => (
                <div key={index} className="order-item">
                    <div className="order-info">
                    <span className="order-id">{order.id}</span>
                    <span className="customer-name">{order.customer}</span>
                    </div>
                    <div className="order-details">
                    <span className="order-amount">{order.amount}</span>
                    <span className={`order-status ${order.status.toLowerCase()}`}>
                        {order.status}
                    </span>
                    </div>
                </div>
                ))}
            </div>
            </div>
            
            <div className="quick-actions">
            <div className="card-header">
                <h3>Quick Actions</h3>
            </div>
            <div className="actions-grid">
                {quickActions.map((action, index) => (
                <button key={index} className="action-btn">
                    <span className="action-icon">{action.icon}</span>
                    <span>{action.text}</span>
                </button>
                ))}
            </div>
            </div>
        </div>

        {/* Low Stock Alert */}
        <div className="low-stock-alert">
            <div className="card-header">
            <h3>Low Stock Alert</h3>
            </div>
            <div className="alert-list">
            {lowStockItems.map((item, index) => (
                <div key={index} className="alert-item">
                <div className="alert-info">
                    <span className="product-name">{item.name}</span>
                    <span className="stock-level">{item.stock}</span>
                </div>
                <button className="order-btn">Order Now</button>
                </div>
            ))}
            </div>
        </div>
        </main>
    );
    };

    export default DashboardContent;