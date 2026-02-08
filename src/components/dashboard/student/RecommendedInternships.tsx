// Displays personalized internship recommendations for the student.
import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { DashboardInternship } from '@/hooks/dashboard/useStudentDashboard';
import '../../../styles/dashboard/student-dashboard.css';

interface RecommendedInternshipsProps {
    internships: DashboardInternship[];
}

const RecommendedInternships: React.FC<RecommendedInternshipsProps> = ({ internships }) => {
    const navigate = useNavigate();

    const highlighted = internships.find(i => i.isHighlighted);
    const others = internships.filter(i => !i.isHighlighted).slice(0, 3);

    return (
        <div className="recommended-section">
            <h3 className="recommended-title">Recommended Internships</h3>

            <div className="recommended-list">
                {/* 1. Highlighted (Top Pick) */}
                {highlighted && (
                    <div className="recommended-item highlighted-item" style={{ border: '2px solid #FFD700', background: 'linear-gradient(to right, #fffbf0, #ffffff)' }}>
                        <div className="recommended-info">
                            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                <span className="badge badge-warning" style={{ fontSize: '0.7rem', padding: '2px 6px', background: '#FFD700', color: '#000', borderRadius: '4px', fontWeight: 'bold' }}>
                                    TOP MATCH {highlighted.semanticMatch ? `(${Math.round(highlighted.semanticMatch * 100)}%)` : ''}
                                </span>
                            </div>
                            <p className="recommended-job-title" style={{ fontWeight: 'bold' }}>{highlighted.title}</p>
                            <p className="recommended-company">{highlighted.company}</p>
                            <p className="recommended-reason" style={{ fontSize: '0.8rem', color: '#16a34a', marginTop: '4px' }}>
                                <span className="material-symbols-outlined" style={{ fontSize: '14px', verticalAlign: 'text-bottom' }}>verified</span> {highlighted.reason}
                            </p>
                        </div>
                        <div className="recommended-actions">
                            <button
                                className="btn btn-primary btn-sm"
                                onClick={() => highlighted.id && navigate(`/dashboard/student/internships/${highlighted.id}`)}
                            >
                                View
                            </button>
                        </div>
                    </div>
                )}

                {/* 2. Other Recommendations */}
                {others.map((internship, index) => (
                    <div key={internship.id || index} className="recommended-item">
                        <div className="recommended-info">
                            <p className="recommended-job-title">{internship.title}</p>
                            <p className="recommended-company">{internship.company}</p>
                            {internship.reason && (
                                <p className="recommended-reason" style={{ fontSize: '0.75rem', color: '#64748b' }}>
                                    {internship.reason}
                                </p>
                            )}
                        </div>
                        <div className="recommended-location">
                            <span className="material-symbols-outlined">location_on</span>
                            <span>{internship.location}</span>
                        </div>
                        <button
                            className="btn btn-secondary"
                            onClick={() => internship.id && navigate(`/dashboard/student/internships/${internship.id}`)}
                        >
                            <span>View</span>
                        </button>
                    </div>
                ))}

                {internships.length === 0 && (
                    <div className="empty-state">
                        <p>Complete your profile to get recommendations!</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default RecommendedInternships;
