import React from 'react';
import { type Experience } from '@/hooks/profile/student/useStudentProfile';

interface ProfileExperienceProps {
    items: Experience[];
    isAdding: boolean;
    isManaging: boolean;
    editingId: string | null;
    onToggleAdd: () => void;
    onToggleManage: () => void;
    newExp: any;
    onNewExpChange: (val: any) => void;
    onSave: () => void;
    onDelete: (id: string) => void;
    onStartEdit: (exp: Experience) => void;
    error?: string | null;
    readOnly?: boolean;
}

export const ProfileExperience: React.FC<ProfileExperienceProps> = ({
    items, isAdding, isManaging, editingId, onToggleAdd, onToggleManage, newExp, onNewExpChange, onSave, onDelete, onStartEdit, error, readOnly = false
}) => (
    <div className="profile-card animate-fade-in">
        <div className="section-header">
            <h2 className="section-title">Experience</h2>
            {!readOnly && (
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    {items.length > 0 && !isAdding && (
                        <button className="edit-btn" onClick={onToggleManage}>
                            {isManaging ? 'Done' : 'Edit'}
                        </button>
                    )}
                    <button className="edit-btn" onClick={onToggleAdd} style={{ background: isAdding ? 'rgba(239, 68, 68, 0.05)' : '', color: isAdding ? '#ef4444' : '' }}>
                        {isAdding ? 'Discard' : '+ Add Experience'}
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
                        <label>Role / Professional Title</label>
                        <input
                            type="text"
                            placeholder="e.g. Frontend Developer"
                            value={newExp.title}
                            onChange={(e) => onNewExpChange({ ...newExp, title: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Organization / Company</label>
                        <input
                            type="text"
                            placeholder="e.g. Google"
                            value={newExp.company}
                            onChange={(e) => onNewExpChange({ ...newExp, company: e.target.value })}
                        />
                    </div>
                    <div className="form-group">
                        <label>Started at</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <select
                                className="bio-textarea"
                                style={{ minHeight: 'auto', padding: '0.6rem', flex: 1 }}
                                value={newExp.startDate ? newExp.startDate.split(' ')[0] : ''}
                                onChange={(e) => {
                                    const year = newExp.startDate ? newExp.startDate.split(' ')[1] : new Date().getFullYear();
                                    onNewExpChange({ ...newExp, startDate: `${e.target.value} ${year}` });
                                }}
                            >
                                <option value="" disabled>Month</option>
                                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                            <select
                                className="bio-textarea"
                                style={{ minHeight: 'auto', padding: '0.6rem', flex: 1 }}
                                value={newExp.startDate ? newExp.startDate.split(' ')[1] : ''}
                                onChange={(e) => {
                                    const month = newExp.startDate ? newExp.startDate.split(' ')[0] : 'Jan';
                                    onNewExpChange({ ...newExp, startDate: `${month} ${e.target.value}` });
                                }}
                            >
                                <option value="" disabled>Year</option>
                                {Array.from({ length: 15 }, (_, i) => new Date().getFullYear() - i).map(y => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Ended at</label>
                        <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <select
                                className="bio-textarea"
                                style={{ minHeight: 'auto', padding: '0.6rem', flex: 1 }}
                                disabled={newExp.isCurrent}
                                value={!newExp.isCurrent && newExp.endDate ? newExp.endDate.split(' ')[0] : ''}
                                onChange={(e) => {
                                    const year = newExp.endDate ? newExp.endDate.split(' ')[1] : new Date().getFullYear();
                                    onNewExpChange({ ...newExp, endDate: `${e.target.value} ${year}` });
                                }}
                            >
                                <option value="" disabled>Month</option>
                                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map(m => (
                                    <option key={m} value={m}>{m}</option>
                                ))}
                            </select>
                            <select
                                className="bio-textarea"
                                style={{ minHeight: 'auto', padding: '0.6rem', flex: 1 }}
                                disabled={newExp.isCurrent}
                                value={!newExp.isCurrent && newExp.endDate ? newExp.endDate.split(' ')[1] : ''}
                                onChange={(e) => {
                                    const month = newExp.endDate ? newExp.endDate.split(' ')[0] : 'Jan';
                                    onNewExpChange({ ...newExp, endDate: `${month} ${e.target.value}` });
                                }}
                            >
                                <option value="" disabled>Year</option>
                                {Array.from({ length: 15 }, (_, i) => new Date().getFullYear() - i).map(y => (
                                    <option key={y} value={y}>{y}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <div className="checkbox-container" onClick={() => onNewExpChange({ ...newExp, isCurrent: !newExp.isCurrent })}>
                            <div className={`modern-checkbox ${newExp.isCurrent ? 'modern-checkbox-active' : ''}`}>
                                {newExp.isCurrent && <span className="material-symbols-outlined" style={{ fontSize: '0.9rem', color: 'white' }}>check</span>}
                            </div>
                            <span className="checkbox-label-text">I am currently working in this role</span>
                        </div>
                    </div>

                    <div className="form-group full-width">
                        <label>Description (Optional)</label>
                        <textarea
                            placeholder="Briefly describe your responsibilities..."
                            value={newExp.description}
                            onChange={(e) => onNewExpChange({ ...newExp, description: e.target.value })}
                        />
                    </div>
                </div>
                <div style={{ display: 'flex', gap: '1.rem' }}>
                    <button className="save-profile-btn" onClick={onSave}>{editingId ? 'Save Changes' : 'Save Experience'}</button>
                    <button className="edit-btn" style={{ marginTop: '1.5rem', height: '48px', padding: '0 1.5rem' }} onClick={onToggleAdd}>Cancel</button>
                </div>
            </div>
        )}

        <div className="timeline">
            {items.map((exp, i) => (
                <div key={exp.id} className="timeline-item animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="timeline-content">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ flex: 1 }}>
                                <h4>{exp.title}</h4>
                                <div className="timeline-subtitle">{exp.company} • {exp.duration}</div>
                            </div>
                            {!readOnly && isManaging && (
                                <div className="manage-controls-row">
                                    <button className="manage-control-btn manage-btn-edit" onClick={() => onStartEdit(exp)} title="Edit">
                                        <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>edit</span>
                                    </button>
                                    <button className="manage-control-btn manage-btn-delete" onClick={() => onDelete(exp.id)} title="Delete">
                                        <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>delete</span>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                    <p className="timeline-desc">{exp.description}</p>
                </div>
            ))}
            {items.length === 0 && !isAdding && (
                <div style={{ textAlign: 'center', padding: '3rem 2rem', opacity: 0.5 }}>
                    <span className="material-symbols-outlined" style={{ fontSize: '3.5rem', marginBottom: '1rem', color: 'var(--primary)' }}>history_edu</span>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '0.5rem', color: '#1e293b' }}>Add your experience</h3>
                    <p className="timeline-desc">Share your internship or work history to stand out!</p>
                </div>
            )}
        </div>
    </div >
);
