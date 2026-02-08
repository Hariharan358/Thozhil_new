import React from 'react';

interface ProfileBioProps {
    bio: string;
    isEditing: boolean;
    onEdit: () => void;
    onSave: () => void;
    onChange: (val: string) => void;
    error?: string | null;
    readOnly?: boolean;
}

export const ProfileBio: React.FC<ProfileBioProps> = ({ bio, isEditing, onEdit, onSave, onChange, error, readOnly = false }) => (
    <div className="profile-card animate-fade-in">
        <div className="section-header">
            <h2 className="section-title">About Me</h2>
            {!readOnly && !isEditing && <button className="edit-btn" onClick={onEdit}>Edit Bio</button>}
        </div>
        {isEditing ? (
            <div className="animate-fade-in">
                {error && (
                    <div style={{
                        color: '#ef4444',
                        fontSize: '0.875rem',
                        marginBottom: '1rem',
                        fontWeight: 500,
                        padding: '0.5rem 0.75rem',
                        background: 'rgba(239, 68, 68, 0.05)',
                        borderRadius: '6px',
                        borderLeft: '3px solid #ef4444'
                    }}>
                        {error}
                    </div>
                )}
                <textarea
                    className="bio-textarea"
                    value={bio}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Tell us about yourself..."
                />
                <button className="save-profile-btn" onClick={onSave}>Update Profile</button>
            </div>
        ) : (
            <p className="timeline-desc">{bio}</p>
        )}
    </div>
);
