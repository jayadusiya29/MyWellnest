import { useState, useEffect } from 'react';
import { FiUsers, FiStar, FiMapPin, FiPhone, FiMail, FiX } from 'react-icons/fi';
import { getSelectedTrainer, unselectTrainer } from '../../api/userApi';

const MyTrainer = () => {
    const [trainer, setTrainer] = useState(null);
    const [loading, setLoading] = useState(true);
    const [unselecting, setUnselecting] = useState(false);

    useEffect(() => {
        fetchSelectedTrainer();
    }, []);

    const fetchSelectedTrainer = async () => {
        setLoading(true);
        try {
            const response = await getSelectedTrainer();
            setTrainer(response.data);
        } catch (error) {
            console.error('Error fetching selected trainer:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleUnselectTrainer = async () => {
        if (unselecting) return;
        
        const confirmed = window.confirm('Are you sure you want to unselect this trainer?');
        if (!confirmed) return;

        setUnselecting(true);
        try {
            await unselectTrainer();
            setTrainer(null);
        } catch (error) {
            console.error('Error unselecting trainer:', error);
            alert('Failed to unselect trainer. Please try again.');
        } finally {
            setUnselecting(false);
        }
    };

    if (loading) {
        return (
            <div className="dash-box">
                <div className="dash-box-icon"><FiUsers /></div>
                <h3>My Trainer</h3>
                <p>Loading trainer information...</p>
            </div>
        );
    }

    if (!trainer) {
        return (
            <div className="dash-box">
                <div className="dash-box-icon"><FiUsers /></div>
                <h3>My Trainer</h3>
                <p className="muted">You haven't selected a trainer yet.</p>
                <div style={{ marginTop: '12px' }}>
                    <a href="/trainers" className="link-btn primary">Find a Trainer</a>
                </div>
            </div>
        );
    }

    return (
        <div className="dash-box">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div className="dash-box-icon"><FiUsers /></div>
                    <h3>My Trainer</h3>
                </div>
                <button
                    onClick={handleUnselectTrainer}
                    disabled={unselecting}
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: '#ef4444',
                        cursor: unselecting ? 'not-allowed' : 'pointer',
                        padding: '4px',
                        borderRadius: '4px',
                        opacity: unselecting ? 0.5 : 1
                    }}
                    title="Unselect trainer"
                >
                    <FiX />
                </button>
            </div>

            <div style={{ display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '16px' }}>
                <img
                    src={trainer.image}
                    alt={trainer.name}
                    style={{
                        width: '60px',
                        height: '60px',
                        borderRadius: '50%',
                        objectFit: 'cover',
                        border: '2px solid #e0f2fe'
                    }}
                />
                <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '16px', color: '#0f172a', fontWeight: 600 }}>
                        {trainer.name}
                    </h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '13px', color: '#64748b', marginBottom: '2px' }}>
                        <FiStar style={{ fill: '#eab308', color: '#eab308' }} /> {trainer.rating}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: '#64748b' }}>
                        <FiMapPin /> {trainer.location}
                    </div>
                </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
                {trainer.specialties.slice(0, 3).map(spec => (
                    <span key={spec} style={{
                        fontSize: '11px',
                        background: '#f1f5f9',
                        color: '#475569',
                        fontWeight: 500,
                        padding: '3px 8px',
                        borderRadius: '99px',
                    }}>
                        {spec}
                    </span>
                ))}
                {trainer.specialties.length > 3 && (
                    <span style={{
                        fontSize: '11px',
                        background: '#f1f5f9',
                        color: '#475569',
                        fontWeight: 500,
                        padding: '3px 8px',
                        borderRadius: '99px',
                    }}>
                        +{trainer.specialties.length - 3} more
                    </span>
                )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                    <FiMail style={{ color: '#2563eb' }} />
                    <span>{trainer.email}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#334155' }}>
                    <FiPhone style={{ color: '#2563eb' }} />
                    <span>{trainer.phone}</span>
                </div>
            </div>

            <div style={{ marginTop: '12px', display: 'flex', gap: '8px' }}>
                <a href="/trainers" className="link-btn primary">Change Trainer</a>
            </div>
        </div>
    );
};

export default MyTrainer;