    import React from 'react';
    import '../assets/styles/Sidebar.scss';

    interface SidebarProps {
    sidebarOpen: boolean;
    activePage: string;
    setActivePage: (page: string) => void;
    setSidebarOpen: (open: boolean) => void;
    }

    const Sidebar: React.FC<SidebarProps> = ({ 
    sidebarOpen, 
    activePage, 
    setActivePage, 
    setSidebarOpen 
    }) => {
    const menuItems = [
        { id: 'dashboard', icon: '📊', text: 'Dashboard' },
        { id: 'products', icon: '🛒', text: 'Products' },
        { id: 'inventory', icon: '📦', text: 'Inventory' },
        { id: 'sales', icon: '💰', text: 'Sales Report' },
        { id: 'customers', icon: '👥', text: 'Customers' },
        { id: 'suppliers', icon: '🚚', text: 'Suppliers' },
        { id: 'expenses', icon: '🧾', text: 'Expenses' },
        { id: 'settings', icon: '⚙️', text: 'Settings' }
    ];

    const handleMenuClick = (pageId: string) => {
        setActivePage(pageId);
        // Close sidebar on mobile after selection
        if (window.innerWidth <= 768) {
        setSidebarOpen(false);
        }
    };

    return (
        <>
        <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
            <nav className="sidebar-nav">
            <div className="sidebar-header">
                <h3>Main Menu</h3>
                <button 
                className="sidebar-close"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                >
                ✕
                </button>
            </div>
            <ul>
                {menuItems.map((item) => (
                <li 
                    key={item.id}
                    className={`nav-item ${activePage === item.id ? 'active' : ''}`}
                    onClick={() => handleMenuClick(item.id)}
                >
                    <span className="nav-icon">{item.icon}</span>
                    <span className="nav-text">{item.text}</span>
                    <span className="nav-arrow">›</span>
                </li>
                ))}
            </ul>
            
            <div className="sidebar-footer">
                <div className="store-status">
                <div className="status-indicator"></div>
                <span>Store Open</span>
                </div>
            </div>
            </nav>
        </aside>
        {sidebarOpen && (
            <div 
            className="sidebar-overlay"
            onClick={() => setSidebarOpen(false)}
            ></div>
        )}
        </>
    );
    };

    export default Sidebar;