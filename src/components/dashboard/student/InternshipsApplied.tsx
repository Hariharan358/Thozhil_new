// List of recent internships the student has applied to.
import React from 'react';
import { useNavigate } from 'react-router-dom';
import type { DashboardInternship, DashboardApplication } from '@/hooks/dashboard/useStudentDashboard';
import '../../../styles/dashboard/student-dashboard.css';

interface InternshipsAppliedProps {
    applications: DashboardApplication[];
    suggestedInternship?: DashboardInternship;
}

const InternshipsApplied: React.FC<InternshipsAppliedProps> = ({ applications, suggestedInternship }) => {
    const navigate = useNavigate();
    const applicationCount = applications.length;

    return (
        <div className="stat-card">
            <h3 className="stat-card-title">Internships Applied</h3>

            {applicationCount > 0 ? (
                <>
                    {/* [VISUAL STATE]: List Preview. Shows recent applications summaries. */}
                    <p className="stat-card-value text-[32px] font-bold">{applicationCount}</p>

                    <div className="stat-card-list">
                        {applications.slice(0, 2).map((app, index) => (
                            <div key={index} className="stat-card-item">
                                <p className="stat-card-item-text">
                                    {app.position} @ {app.company}
                                </p>
                                <span className={`status-badge ${app.statusClass}`}>
                                    {app.statusText}
                                </span>
                            </div>
                        ))}
                    </div>
                    {/* [VISUAL STATE]: Primary Action. Link to full applications list. */}
                    <a
                        href="#"
                        className="stat-card-link"
                        onClick={(e) => {
                            e.preventDefault();
                            navigate('/dashboard/student/applications');
                        }}
                    >
                        View All Applications
                    </a>
                </>
            ) : (
                <div className="stat-card-empty">
                    {suggestedInternship ? (
                        /* [VISUAL STATE]: Empty State (With Rec). Shows specific internship recommendation. */
                        <div className="suggested-preview">
                            <span className="suggested-badge">Recommended Pick</span>
                            <div className="suggested-info">
                                <h4 className="suggested-title">{suggestedInternship.title}</h4>
                                <p className="suggested-company">{suggestedInternship.company}</p>
                            </div>
                            <button
                                className="btn btn-gradient btn-sm full-width mb-1"
                                onClick={() => suggestedInternship.id && navigate(`/dashboard/student/internships/${suggestedInternship.id}`)}
                            >
                                <span>View Details</span>
                            </button>
                            <button
                                className="btn btn-ghost btn-sm full-width"
                                onClick={() => navigate('/dashboard/student/internships')}
                            >
                                <span>Browse Similar</span>
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* [VISUAL STATE]: Empty State (Generic). Shows placeholder and browse button. */}
                            <div className="empty-icon-wrapper">
                                <span className="material-symbols-outlined">assignment_late</span>
                            </div>
                            <p className="empty-text">No applications yet. Start your journey today!</p>
                            <button
                                className="btn btn-primary btn-sm btn-auto mt-1"
                                onClick={() => navigate('/dashboard/student/internships')}
                            >
                                <span>Find Internships</span>
                            </button>
                        </>
                    )}
                </div>
            )}
        </div>
    );
};

export default InternshipsApplied;
