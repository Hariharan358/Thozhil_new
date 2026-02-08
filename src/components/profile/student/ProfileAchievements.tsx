import React from 'react';
import { type Achievement } from '@/hooks/profile/student/useStudentProfile';

interface ProfileAchievementsProps {
    items: Achievement[];
    isAdding: boolean;
    isManaging: boolean;
    editingId: string | null;
    onToggleAdd: () => void;
    onToggleManage: () => void;
    newAch: any;
    onNewAchChange: (val: any) => void;
    onSave: () => void;
    onDelete: (id: string) => void;
    onStartEdit: (ach: Achievement) => void;
    error?: string | null;
    readOnly?: boolean;
}

export const ProfileAchievements: React.FC<ProfileAchievementsProps> = ({
    items, isAdding, isManaging, editingId, onToggleAdd, onToggleManage, newAch, onNewAchChange, onSave, onDelete, onStartEdit, error, readOnly = false
}) => (
    <div className="profile-card animate-fade-in">
        <div className="section-header">
            <h2 className="section-title">Achievements</h2>
            {!readOnly && (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    {items.length > 0 && !isAdding && (
                        <button className="edit-btn" onClick={onToggleManage}>
                            {isManaging ? 'Done' : 'Edit'}
                        </button>
                    )}
                    <button className="edit-btn" onClick={onToggleAdd} style={{ background: isAdding ? 'rgba(239, 68, 68, 0.05)' : '', color: isAdding ? '#ef4444' : '' }}>
                        {isAdding ? 'Discard' : '+ Add'}
                    </button>
                </div>
            )}
        </div>

        {isAdding && (
            <div className="experience-form animate-fade-in" style={{ padding: '1.5rem' }}>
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
                <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
                    <div className="form-group">
                        <label>Achievement Title</label>
                        <input
                            type="text"
                            placeholder="e.g. AWS Certified Developer"
                            value={newAch.title}
                            onChange={(e) => onNewAchChange({ ...newAch, title: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Issuer / Details</label>
                        <input
                            type="text"
                            placeholder="e.g. Amazon Web Services (2024)"
                            value={newAch.issuer}
                            onChange={(e) => onNewAchChange({ ...newAch, issuer: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Category Icon</label>
                        <select
                            className="bio-textarea"
                            style={{ minHeight: 'auto', padding: '0.875rem 1rem' }}
                            value={newAch.icon}
                            onChange={(e) => onNewAchChange({ ...newAch, icon: e.target.value })}
                        >
                            <option value="workspace_premium">Premium / Certificate</option>
                            <option value="verified">Verified / Badge</option>
                            <option value="military_tech">Award / Trophy</option>
                            <option value="star">Star / recognition</option>
                        </select>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button className="save-profile-btn" style={{ marginTop: 0 }} onClick={onSave}>{editingId ? 'Save Changes' : 'Add Achievement'}</button>
                    <button className="edit-btn" onClick={onToggleAdd}>Cancel</button>
                </div>
            </div>
        )}

        <div className="achievements-list">
            {items.map((ach, i) => (
                <div key={ach.id} className="achievement-item animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                    <span className="material-symbols-outlined achievement-icon">{ach.icon}</span>
                    <div className="achievement-info" style={{ flex: 1 }}>
                        <h5>{ach.title}</h5>
                        <p>{ach.issuer}</p>
                    </div>
                    {!readOnly && isManaging && (
                        <div className="manage-controls-row" style={{ gap: '0.4rem' }}>
                            <button className="manage-control-btn manage-btn-edit" onClick={() => onStartEdit(ach)} title="Edit">
                                <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>edit</span>
                            </button>
                            <button className="manage-control-btn manage-btn-delete" onClick={() => onDelete(ach.id)} title="Delete">
                                <span className="material-symbols-outlined" style={{ fontSize: '1.125rem' }}>delete</span>
                            </button>
                        </div>
                    )}
                </div>
            ))}
            {items.length === 0 && !isAdding && (
                <div style={{ textAlign: 'center', padding: '1.5rem 1rem', opacity: 0.5 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', color: '#FACC15' }}>military_tech</span>
                    <h4 style={{ fontWeight: 700, marginBottom: '0.25rem', color: '#1e293b' }}>Add achievements</h4>
                    <p className="timeline-desc" style={{ fontSize: '0.8rem' }}>Showcase your biggest wins!</p>
                </div>
            )}
        </div>
    </div>
);
