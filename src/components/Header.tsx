    import React from 'react';
    import '../assets/styles/Header.scss';
    import logo from '../assets/images/logo.png'

    interface HeaderProps {
    sidebarOpen: boolean;
    setSidebarOpen: (open: boolean) => void;
    onLogout: () => void;
    }

    const Header: React.FC<HeaderProps> = ({  onLogout }) => {
    return (
        <header className="dashboard-header">
        <div className="header-left">
            {/* <button 
            className="menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
            >
            <span className={`hamburger ${sidebarOpen ? 'active' : ''}`}></span>
            </button> */}
            <div className="store-brand">
            <div className="store-logo">
                <img src={logo} alt="logo" />
            </div>
            <div className="store-info">
                <h1>Pramod Store</h1>
                <p>Since 1995</p>
            </div>
            </div>
        </div>
        
        <div className="header-center">
            <div className="search-bar">
            <input type="text" placeholder="Search products, customers..." />
            <button>🔍</button>
            </div>
        </div>
        
        <div className="header-right">
            <button className="notification-btn" aria-label="Notifications">
            🔔
            <span className="notification-badge">3</span>
            </button>
            
            <div className="user-profile">
            <div className="user-info">
                <span className="user-name">Pramod Kumar</span>
                <span className="user-role">Store Owner</span>
            </div>
            <div className="user-avatar">
                <span>PK</span>
            </div>
            </div>
            
            <button className="logout-btn" onClick={onLogout}>
            <span className="logout-text">Logout</span>
            <span className="logout-icon">⏻</span>
            </button>
        </div>
        </header>
    );
    };

    export default Header;