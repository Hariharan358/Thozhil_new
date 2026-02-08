import React from 'react';
import { type Engagement } from '@/hooks/profile/student/useStudentProfile';

interface ProfileEngagementsProps {
    items: Engagement[];
    isAdding: boolean;
    isManaging: boolean;
    editingId: string | null;
    onToggleAdd: () => void;
    onToggleManage: () => void;
    newEngage: any;
    onNewEngageChange: (val: any) => void;
    onSave: () => void;
    onDelete: (id: string) => void;
    onStartEdit: (item: Engagement) => void;
    error?: string | null;
    readOnly?: boolean;
}

export const ProfileEngagements: React.FC<ProfileEngagementsProps> = ({
    items, isAdding, isManaging, editingId, onToggleAdd, onToggleManage, newEngage, onNewEngageChange, onSave, onDelete, onStartEdit, error, readOnly = false
}) => (
    <div className="profile-card animate-fade-in" style={{ gridColumn: '1 / -1' }}>
        <div className="section-header">
            <h2 className="section-title">Engagements</h2>
            {!readOnly && (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {items.length > 0 && !isAdding && (
                        <button className="edit-btn" onClick={onToggleManage}>
                            {isManaging ? 'Done' : 'Edit'}
                        </button>
                    )}
                    <button className="edit-btn" onClick={onToggleAdd} style={{ background: isAdding ? 'rgba(239, 68, 68, 0.05)' : '', color: isAdding ? '#ef4444' : '' }}>
                        {isAdding ? 'Discard' : '+ Add Engagement'}
                    </button>
                </div>
            )}
        </div>

        {isAdding && (
            <div className="experience-form animate-fade-in">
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
                <div className="form-grid">
                    <div className="form-group">
                        <label>Engagement / Workshop Title</label>
                        <input
                            type="text"
                            placeholder="e.g. Advanced React Workshop"
                            value={newEngage.title}
                            onChange={(e) => onNewEngageChange({ ...newEngage, title: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Detail / Duration</label>
                        <input
                            type="text"
                            placeholder="e.g. Completed 12 hours intensive training"
                            value={newEngage.detail}
                            onChange={(e) => onNewEngageChange({ ...newEngage, detail: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Type / Tag</label>
                        <select
                            className="bio-textarea"
                            style={{ minHeight: 'auto', padding: '0.875rem 1rem' }}
                            value={newEngage.tag}
                            onChange={(e) => onNewEngageChange({ ...newEngage, tag: e.target.value })}
                        >
                            <option value="CERTIFIED">CERTIFIED</option>
                            <option value="ACHIEVEMENT">ACHIEVEMENT</option>
                            <option value="PARTICIPATION">PARTICIPATION</option>
                            <option value="WORKSHOP">WORKSHOP</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Icon</label>
                        <select
                            className="bio-textarea"
                            style={{ minHeight: 'auto', padding: '0.875rem 1rem' }}
                            value={newEngage.icon}
                            onChange={(e) => onNewEngageChange({ ...newEngage, icon: e.target.value })}
                        >
                            <option value="school">Education / Workshop</option>
                            <option value="terminal">Code / Hackathon</option>
                            <option value="groups">Group / Collaboration</option>
                            <option value="volunteer_activism">Volunteer / Social</option>
                        </select>
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                    <button className="save-profile-btn" style={{ marginTop: 0 }} onClick={onSave}>{editingId ? 'Save Changes' : 'Save Engagement'}</button>
                    <button className="edit-btn" onClick={onToggleAdd}>Cancel</button>
                </div>
            </div>
        )}

        <div className="engagements-grid">
            {items.map((item, i) => (
                <div key={item.id} className="engagement-card animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="engagement-card-header">
                        <span className="material-symbols-outlined engagement-card-icon">{item.icon}</span>
                        {!readOnly && isManaging && (
                            <div className="manage-controls-row">
                                <button className="manage-control-btn manage-btn-edit" onClick={() => onStartEdit(item)} title="Edit">
                                    <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>edit</span>
                                </button>
                                <button className="manage-control-btn manage-btn-delete" onClick={() => onDelete(item.id)} title="Delete">
                                    <span className="material-symbols-outlined" style={{ fontSize: '1rem' }}>delete</span>
                                </button>
                            </div>
                        )}
                    </div>
                    <div className="engagement-card-content">
                        <h4>{item.title}</h4>
                        <p>{item.detail}</p>
                    </div>
                    <div className={`engagement-card-tag ${item.tag.toLowerCase()}`}>
                        {item.tag}
                    </div>
                </div>
            ))}

            {items.length === 0 && !isAdding && (
                <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3rem 2rem', opacity: 0.5 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>hub</span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1e293b' }}>Add your engagements</h3>
                    <p className="timeline-desc">Workshops, Hackathons, and more. Show your active journey!</p>
                </div>
            )}
        </div>
    </div>
);
