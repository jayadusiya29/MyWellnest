import { useEffect, useState } from 'react';
import Dashboard from '../pages/Dashboard';
import TrainerDashboard from '../pages/TrainerDashboard';

const RoleDashboard = ({ onLogout }) => {
    const [userRole, setUserRole] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const role = localStorage.getItem('role');
        setUserRole(role);
        setLoading(false);
    }, []);

    if (loading) {
        return (
            <div style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                height: '100vh',
                backgroundColor: '#f8fafc'
            }}>
                <div>Loading...</div>
            </div>
        );
    }

    // Render appropriate dashboard based on role
    if (userRole === 'ROLE_TRAINER') {
        return <TrainerDashboard onLogout={onLogout} />;
    }

    // Default to regular user dashboard
    return <Dashboard onLogout={onLogout} />;
};

export default RoleDashboard;