import React from 'react';
import { createPortal } from 'react-dom';

interface ProfileHeaderProps {
    user: any;
    strength: number;
    primaryRole: string;
    isEditingRole: boolean;
    isSaving?: boolean;
    onEditRole: () => void;
    onSaveRole: () => void;
    onRoleChange: (val: string) => void;
    onSaveBasic: (fields: any) => Promise<void>;
    error?: string | null;
    readOnly?: boolean;
}

export const ProfileHeader: React.FC<ProfileHeaderProps> = ({
    user, strength, primaryRole, isEditingRole, isSaving, onEditRole, onSaveRole, onRoleChange, onSaveBasic, error, readOnly = false
}) => {
    const radius = 36;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (strength / 100) * circumference;

    const [isEditingMeta, setIsEditingMeta] = React.useState(false);
    const [metaData, setMetaData] = React.useState({
        degree: user?.degree || '',
        specialization: user?.specialization || '',
        collegeName: user?.collegeName || '',
        city: user?.city || '',
        state: user?.state || '',
        linkedinUrl: user?.linkedinUrl || '',
        githubUrl: user?.githubUrl || '',
        portfolioUrl: user?.portfolioUrl || ''
    });

    const handleSaveMeta = async () => {
        await onSaveBasic(metaData);
        setIsEditingMeta(false);
    };

    React.useEffect(() => {
        setMetaData({
            degree: user?.degree || '',
            specialization: user?.specialization || '',
            collegeName: user?.collegeName || '',
            city: user?.city || '',
            state: user?.state || '',
            linkedinUrl: user?.linkedinUrl || '',
            githubUrl: user?.githubUrl || '',
            portfolioUrl: user?.portfolioUrl || ''
        });
    }, [user]);

    return (
        <div className="profile-card profile-header-card animate-fade-in">
            <div className="profile-identity">
                <div
                    className="profile-avatar-large"
                    style={{ backgroundImage: `url('${user?.profilePictureUrl || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAC9Itld376700jjjrgL2a7TkB7NDsvVj0pJ3Blrv5MlFKT2Mblarp96n4xb8gyZtu8GNGWDtvyyOsGX2Mwg7rJyx1KcTlmu4rD6MRLYPRU64N7qjuS6usVldJKrV-g5OmqoiODQEoMusN0SYAaoBjNC8C7cRCLt6sgdv6gREOJDkVXrQt6D4gpRW_kgP5WjPIlVtyOFJzGcTPAnGibO6AA4x-bdB678Ix1nrYm_Ttm3h6hJqRyV4Ksridng7-rsIMl2R0k8PssB48'}')` }}
                ></div>
                <div className="profile-info-main">
                    <h1>{user?.fullName || 'Student Name'}</h1>

                    {isEditingRole ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            {error && <div style={{ color: '#ef4444', fontSize: '0.8rem', fontWeight: 500 }}>{error}</div>}
                            <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                                <input
                                    className="bio-textarea"
                                    style={{
                                        minHeight: 'auto',
                                        padding: '0.6rem 1rem',
                                        width: '300px'
                                    }}
                                    value={primaryRole}
                                    onChange={(e) => onRoleChange(e.target.value)}
                                    placeholder="e.g. Full Stack Developer"
                                    autoFocus
                                />
                                <button className="save-profile-btn" style={{ marginTop: 0, padding: '0.6rem 1.5rem' }} onClick={onSaveRole}>Save</button>
                            </div>
                        </div>
                    ) : (
                        <div className="profile-tagline" onClick={!readOnly ? onEditRole : undefined} style={{ cursor: !readOnly ? 'pointer' : 'default' }}>
                            {primaryRole || "Add your professional role"}
                            {!readOnly && <span className="material-symbols-outlined" style={{ fontSize: '1.25rem', opacity: 0.5 }}>edit_square</span>}
                        </div>
                    )}

                    <div className="profile-meta-row">
                        <div className="meta-item">
                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>school</span>
                            <span>
                                {user?.degree || 'Degree'}
                                {user?.specialization ? ` in ${user.specialization}` : ''} • {user?.collegeName || 'College Name'}
                            </span>
                        </div>
                        <div className="meta-item">
                            <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>location_on</span>
                            <span>{user?.city ? `${user.city}, ${user.state}` : 'Location'}</span>
                        </div>
                    </div>

                    <div className="profile-social-row" style={{ marginTop: '1rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        {user?.linkedinUrl && (
                            <a href={user.linkedinUrl} target="_blank" rel="noopener noreferrer" className="social-link">
                                <span className="material-symbols-outlined">link</span> LinkedIn
                            </a>
                        )}
                        {user?.githubUrl && (
                            <a href={user.githubUrl} target="_blank" rel="noopener noreferrer" className="social-link">
                                <span className="material-symbols-outlined">code</span> GitHub
                            </a>
                        )}
                        {user?.portfolioUrl && (
                            <a href={user.portfolioUrl} target="_blank" rel="noopener noreferrer" className="social-link">
                                <span className="material-symbols-outlined">language</span> Portfolio
                            </a>
                        )}
                        {(!user?.linkedinUrl && !user?.githubUrl && !user?.portfolioUrl) && (
                            <span style={{ fontSize: '0.875rem', opacity: 0.6 }}>No social links added</span>
                        )}
                        {!readOnly && (
                            <button className="edit-btn" style={{ marginLeft: 'auto', padding: '0.4rem 0.8rem', fontSize: '0.75rem' }} onClick={() => setIsEditingMeta(true)}>
                                Edit Links & Info
                            </button>
                        )}
                    </div>

                    {/* Modal for Editing Basic Info & Socials - Using Portal to avoid parent transform clipping */}
                    {isEditingMeta && createPortal(
                        <div style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            backgroundColor: 'rgba(15, 23, 42, 0.8)',
                            backdropFilter: 'blur(8px)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 9999, // Extremely high z-index
                            padding: '2rem'
                        }} onClick={() => setIsEditingMeta(false)}>
                            <div
                                className="profile-card animate-fade-in"
                                style={{
                                    width: '100%',
                                    maxWidth: '650px',
                                    background: 'white',
                                    maxHeight: '90vh',
                                    overflowY: 'auto',
                                    position: 'relative',
                                    padding: '2.5rem',
                                    boxShadow: '0 20px 50px rgba(0,0,0,0.3)',
                                    border: '1px solid rgba(0,0,0,0.1)'
                                }}
                                onClick={e => e.stopPropagation()}
                            >
                                <div className="section-header">
                                    <h2 className="section-title">Edit Basic Info & Socials</h2>
                                    <button className="edit-btn" onClick={() => setIsEditingMeta(false)} style={{ background: 'none', padding: '0.5rem', border: 'none' }}>
                                        <span className="material-symbols-outlined">close</span>
                                    </button>
                                </div>

                                <div className="experience-form" style={{ background: 'transparent', border: 'none', padding: 0, marginBottom: 0 }}>
                                    <div className="form-grid">
                                        <div className="form-group">
                                            <label>College Name</label>
                                            <input type="text" value={metaData.collegeName} onChange={e => setMetaData({ ...metaData, collegeName: e.target.value })} placeholder="Enter your college" />
                                        </div>
                                        <div className="form-group">
                                            <label>Degree</label>
                                            <input type="text" value={metaData.degree} onChange={e => setMetaData({ ...metaData, degree: e.target.value })} placeholder="e.g. B.Tech" />
                                        </div>
                                        <div className="form-group">
                                            <label>Specialization</label>
                                            <input type="text" value={metaData.specialization} onChange={e => setMetaData({ ...metaData, specialization: e.target.value })} placeholder="e.g. Computer Science" />
                                        </div>
                                        <div className="form-group">
                                            <label>City</label>
                                            <input type="text" value={metaData.city} onChange={e => setMetaData({ ...metaData, city: e.target.value })} placeholder="e.g. Chennai" />
                                        </div>
                                        <div className="form-group">
                                            <label>State</label>
                                            <input type="text" value={metaData.state} onChange={e => setMetaData({ ...metaData, state: e.target.value })} placeholder="e.g. TN" />
                                        </div>
                                        <div className="form-group">
                                            <label>LinkedIn URL</label>
                                            <input type="text" value={metaData.linkedinUrl} onChange={e => setMetaData({ ...metaData, linkedinUrl: e.target.value })} placeholder="https://linkedin.com/in/..." />
                                        </div>
                                        <div className="form-group">
                                            <label>GitHub URL</label>
                                            <input type="text" value={metaData.githubUrl} onChange={e => setMetaData({ ...metaData, githubUrl: e.target.value })} placeholder="https://github.com/..." />
                                        </div>
                                        <div className="form-group">
                                            <label>Portfolio URL</label>
                                            <input type="text" value={metaData.portfolioUrl} onChange={e => setMetaData({ ...metaData, portfolioUrl: e.target.value })} placeholder="https://yourportfolio.com" />
                                        </div>
                                    </div>

                                    <div style={{ display: 'flex', gap: '1rem', marginTop: '2.5rem' }}>
                                        <button className="save-profile-btn" style={{ marginTop: 0, flex: 2, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }} onClick={handleSaveMeta} disabled={isSaving}>
                                            {isSaving && <span className="material-symbols-outlined spin" style={{ fontSize: '1.25rem' }}>progress_activity</span>}
                                            {isSaving ? 'Saving...' : 'Save Changes'}
                                        </button>
                                        <button className="edit-btn" style={{ flex: 1 }} onClick={() => setIsEditingMeta(false)} disabled={isSaving}>Cancel</button>
                                    </div>
                                </div>
                            </div>
                        </div>,
                        document.body
                    )}
                </div>
            </div>

            <div className="profile-strength-box">
                <svg className="strength-circle-svg">
                    <circle className="strength-bg" cx="45" cy="45" r={radius} />
                    <circle
                        className="strength-progress"
                        cx="45" cy="45" r={radius}
                        style={{ strokeDasharray: circumference, strokeDashoffset: offset }}
                    />
                </svg>
                <div className="strength-label">{strength}% Completed</div>
            </div>
        </div>
    );
};
