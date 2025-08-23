    import React, { useState, useEffect } from 'react';
    import Header from '../../components/Header';
    import Sidebar from '../../components/Sidebar';
    import DashboardContent from './DashboardPage';
    import '../../assets/styles/DashboardPage.scss';

    const DashboardPage: React.FC = () => {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [activePage, setActivePage] = useState('dashboard');
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkScreenSize = () => {
        const mobile = window.innerWidth <= 768;
        setIsMobile(mobile);
        if (!mobile && !sidebarOpen) {
            setSidebarOpen(true);
        }
        if (mobile && sidebarOpen) {
            setSidebarOpen(false);
        }
        };

        checkScreenSize();
        window.addEventListener('resize', checkScreenSize);
        return () => window.removeEventListener('resize', checkScreenSize);
    }, [sidebarOpen]);

    const handleLogout = () => {
        console.log('Logging out...');
        window.location.href = '/login';
    };

    return (
        <div className="dashboard-container">
        <Header 
            sidebarOpen={sidebarOpen}
            setSidebarOpen={setSidebarOpen}
            onLogout={handleLogout}
        />
        
        <div className="dashboard-content">
            <Sidebar 
            sidebarOpen={sidebarOpen}
            activePage={activePage}
            setActivePage={setActivePage}
            setSidebarOpen={setSidebarOpen}
            />
            
            <DashboardContent activePage={activePage} />
        </div>
        </div>
    );
    };

    export default DashboardPage;