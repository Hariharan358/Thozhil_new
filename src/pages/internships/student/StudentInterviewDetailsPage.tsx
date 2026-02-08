import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StudentSidebar from '@/components/dashboard/student/DashboardSidebar';
import '@/styles/dashboard/student-dashboard.css';
import '@/styles/internships/student/student-interview-details.css';

export default function StudentInterviewDetailsPage() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();

    // 🎯 MOCK DATA
    const mockInterview = {
        company: 'Stripe',
        role: 'Product Designer',
        status: 'Scheduled',
        dateTime: '15 Mar 2024, 10:30 AM',
        mode: 'Online: Google Meet',
        meetingLink: 'https://meet.google.com/xyz-abc-pqr',
        interviewer: 'Jane Doe',
        designation: 'Lead Product Designer',
        instructions: [
            'Ensure a stable internet connection for a smooth video call.',
            'Test your microphone and camera beforehand.',
            'Choose a quiet, well-lit space free from distractions.',
            'Have your portfolio link and resume ready to share if needed.'
        ]
    };

    return (
        <div className="student-dashboard">
            <div className="dashboard-container">
                <StudentSidebar />

                <main className="dashboard-main">
                    <div className="dashboard-content">
                        <div className="interview-details-container">

                            {/* Header */}
                            <div className="details-header-section">
                                <h1 className="details-page-title">Interview Details</h1>
                                <p className="details-page-subtitle">Please be ready on time and check your audio/video setup.</p>
                            </div>

                            {/* Main Card */}
                            <div className="interview-details-card">

                                {/* Card Header */}
                                <div className="id-card-header">
                                    <div className="id-company-role">
                                        <h2 className="id-company-name">{mockInterview.company}</h2>
                                        <p className="id-role-name">{mockInterview.role}</p>
                                    </div>
                                    <span className="id-status-badge">{mockInterview.status}</span>
                                </div>

                                {/* Info Grid */}
                                <div className="id-info-grid">

                                    {/* Date & Time */}
                                    <div className="id-info-item">
                                        <div className="id-icon-box bg-blue-100">
                                            <span className="material-symbols-outlined text-blue-600">calendar_month</span>
                                        </div>
                                        <div className="id-info-content">
                                            <span className="id-label">Date & Time</span>
                                            <span className="id-value">{mockInterview.dateTime}</span>
                                        </div>
                                    </div>

                                    {/* Mode */}
                                    <div className="id-info-item">
                                        <div className="id-icon-box bg-purple-100">
                                            <span className="material-symbols-outlined text-purple-600">videocam</span>
                                        </div>
                                        <div className="id-info-content">
                                            <span className="id-label">Mode</span>
                                            <span className="id-value">{mockInterview.mode}</span>
                                        </div>
                                    </div>

                                    {/* Meeting Link */}
                                    <div className="id-info-item">
                                        <div className="id-icon-box bg-indigo-100">
                                            <span className="material-symbols-outlined text-indigo-600">link</span>
                                        </div>
                                        <div className="id-info-content">
                                            <span className="id-label">Meeting Link</span>
                                            <div className="id-link-wrapper">
                                                <a href={mockInterview.meetingLink} target="_blank" rel="noreferrer" className="id-link-text">
                                                    {mockInterview.meetingLink}
                                                </a>
                                                <span className="material-symbols-outlined id-copy-icon">content_copy</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Interviewer */}
                                    <div className="id-info-item">
                                        <div className="id-icon-box bg-orange-100">
                                            <span className="material-symbols-outlined text-orange-600">person</span>
                                        </div>
                                        <div className="id-info-content">
                                            <span className="id-label">Interviewer</span>
                                            <span className="id-value">{mockInterview.interviewer}</span>
                                        </div>
                                    </div>

                                    {/* Designation */}
                                    <div className="id-info-item">
                                        <div className="id-icon-box bg-sky-100">
                                            <span className="material-symbols-outlined text-sky-600">badge</span>
                                        </div>
                                        <div className="id-info-content">
                                            <span className="id-label">Designation</span>
                                            <span className="id-value">{mockInterview.designation}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="id-divider"></div>

                                {/* Instructions */}
                                <div className="id-instructions-section">
                                    <h3 className="id-section-title">Interview Instructions</h3>
                                    <ul className="id-instructions-list">
                                        {mockInterview.instructions.map((inst, index) => (
                                            <li key={index} className="id-instruction-item">
                                                <span className="material-symbols-outlined id-check-icon">check_circle</span>
                                                <span className="id-instruction-text">{inst}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Actions */}
                                <div className="id-actions-row">
                                    <button className="id-btn-join" onClick={() => navigate(`/dashboard/student/interviews/${id || 'mock-id'}/join`)}>
                                        <span className="material-symbols-outlined">video_call</span>
                                        Join Interview
                                    </button>
                                    <button className="id-btn-calendar">
                                        <span className="material-symbols-outlined">calendar_add_on</span>
                                        Add to Calendar
                                    </button>
                                </div>

                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
