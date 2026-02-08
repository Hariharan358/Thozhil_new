import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import RecruiterSidebar from '@/components/dashboard/recruiter/RecruiterSidebar';
import '@/styles/dashboard/recruiter-dashboard.css';
import '@/styles/internships/recruiter/application-details.css';

export default function RecruiterApplicationDetailsPage() {
    const navigate = useNavigate();

    // MOCK DATA for Exact UI Match as requested
    const mockApp = {
        id: 'APP-2024-849',
        appId: '12345',
        appliedTime: 'Applied 2 days ago',
        student: {
            name: 'Sundar',
            avatar: 'https://i.pravatar.cc/150?u=sundar',
            university: 'Anna University',
            gpa: '9.2 / 10.0',
            skills: ['React.js', 'Node.js', 'Typescript', 'Figma']
        },
        role: 'Software Engineering Intern',
        status: 'Pending'
    };

    return (
        <div className="recruiter-dashboard-container">
            <RecruiterSidebar />
            <main className="recruiter-main">
                <div className="app-details-container">

                    {/* Header Breadcrumb */}
                    <div className="app-breadcrumb">
                        <Link to="/dashboard/recruiter/applications" className="breadcrumb-link-light">Applications</Link>
                        <span className="breadcrumb-separator">/</span>
                        <span className="app-breadcrumb-current">Review Application #{mockApp.id}</span>
                    </div>

                    {/* Back Link */}
                    <div className="app-back-link-wrapper">
                        <button onClick={() => navigate(-1)} className="btn-back-link">
                            <span className="material-symbols-outlined">arrow_back</span>
                            Back to List
                        </button>
                    </div>

                    {/* Main Card */}
                    <div className="app-details-card">

                        {/* Top Section */}
                        <div className="app-card-top">
                            <span className="status-badge-pending">
                                <span className="status-dot"></span> Pending
                            </span>

                            <div className="app-avatar-wrapper">
                                <img src={mockApp.student.avatar} alt="Sundar" className="app-avatar-img" />
                            </div>

                            <h1 className="app-candidate-name">{mockApp.student.name}</h1>
                            <p className="app-candidate-role">{mockApp.role}</p>

                            <div className="app-meta-row">
                                <span className="meta-item">
                                    <span className="material-symbols-outlined">badge</span>
                                    App ID: #{mockApp.appId}
                                </span>
                                <span className="meta-separator">|</span>
                                <span className="meta-item">
                                    <span className="material-symbols-outlined">schedule</span>
                                    {mockApp.appliedTime}
                                </span>
                            </div>
                        </div>

                        {/* Middle Section: Info Grid */}
                        <div className="app-card-middle">
                            <div className="info-grid-row">
                                <div className="info-col">
                                    <span className="info-label">UNIVERSITY</span>
                                    <span className="info-value">{mockApp.student.university}</span>
                                </div>
                                <div className="info-col">
                                    <span className="info-label">GPA</span>
                                    <span className="info-value">{mockApp.student.gpa}</span>
                                </div>
                            </div>

                            <div className="info-skills-row">
                                <span className="info-label">SKILLS</span>
                                <div className="skills-list">
                                    {mockApp.student.skills.map(skill => (
                                        <span key={skill} className="skill-tag">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Bottom Section: Actions */}
                        <div className="app-card-bottom">
                            <div className="action-buttons-row">
                                <button className="btn-action-shortlist">
                                    <span className="material-symbols-outlined">check_circle</span>
                                    Shortlist Candidate
                                </button>
                                <button className="btn-action-reject">
                                    <span className="material-symbols-outlined">cancel</span>
                                    Reject Application
                                </button>
                            </div>

                            <div className="remarks-section">
                                <label className="remarks-label">Remarks (Optional)</label>
                                <div className="textarea-wrapper">
                                    <textarea
                                        className="remarks-textarea"
                                        placeholder="Add any internal notes about this decision..."
                                        maxLength={500}
                                    ></textarea>
                                    <span className="char-count">0/500</span>
                                </div>
                            </div>
                        </div>

                    </div>

                    <p className="disclaimer-text">
                        This action cannot be undone immediately. Please review carefully.
                    </p>

                </div>
            </main>
        </div>
    );
}
