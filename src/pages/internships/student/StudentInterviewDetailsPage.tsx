import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import StudentSidebar from '@/components/dashboard/student/DashboardSidebar';
import '@/styles/dashboard/student-dashboard.css';
import '@/styles/internships/student/student-interviews.css'; // Assuming shared styles or specific?
// Actually in step 896 I didn't see a specific css import for details page other than potentially interviews css.
// But check step 896 content... I don't see specific css import other than dashboard.
// Ah, step 896 snippet didn't show imports fully.
// But Step 841 showed "StudentInterviewDetailsPage.tsx" using "student-interviews.css" usually. 
// Let's assume student-interviews.css covers it or inline styles were used (the snippet had classNames).
// I will include student-interviews.css.

interface InterviewDetail {
    company: string;
    role: string;
    status: string;
    dateTime: string;
    mode: string;
    meetingLink: string;
    interviewer: string;
    designation: string;
    instructions: string[];
}

export default function StudentInterviewDetailsPage() {
    const navigate = useNavigate();
    const { id } = useParams<{ id: string }>();
    const [interview, setInterview] = useState<InterviewDetail | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch details (mocking by ignoring ID and fetching single file)
        fetch('/data/student/interview-details.json')
            .then(res => res.json())
            .then(data => {
                setInterview(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load interview details', err);
                setLoading(false);
            });
    }, [id]);

    if (loading) {
        return (
            <div className="student-dashboard">
                <div className="dashboard-container">
                    <StudentSidebar />
                    <main className="dashboard-main flex items-center justify-center">
                        Loading details...
                    </main>
                </div>
            </div>
        );
    }

    if (!interview) {
        return (
            <div className="student-dashboard">
                <div className="dashboard-container">
                    <StudentSidebar />
                    <main className="dashboard-main flex items-center justify-center">
                        Interview not found.
                    </main>
                </div>
            </div>
        );
    }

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
                                        <h2 className="id-company-name">{interview.company}</h2>
                                        <p className="id-role-name">{interview.role}</p>
                                    </div>
                                    <span className="id-status-badge">{interview.status}</span>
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
                                            <span className="id-value">{interview.dateTime}</span>
                                        </div>
                                    </div>

                                    {/* Mode */}
                                    <div className="id-info-item">
                                        <div className="id-icon-box bg-purple-100">
                                            <span className="material-symbols-outlined text-purple-600">videocam</span>
                                        </div>
                                        <div className="id-info-content">
                                            <span className="id-label">Mode</span>
                                            <span className="id-value">{interview.mode}</span>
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
                                                <a href={interview.meetingLink} target="_blank" rel="noreferrer" className="id-link-text">
                                                    {interview.meetingLink}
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
                                            <span className="id-value">{interview.interviewer}</span>
                                        </div>
                                    </div>

                                    {/* Designation */}
                                    <div className="id-info-item">
                                        <div className="id-icon-box bg-sky-100">
                                            <span className="material-symbols-outlined text-sky-600">badge</span>
                                        </div>
                                        <div className="id-info-content">
                                            <span className="id-label">Designation</span>
                                            <span className="id-value">{interview.designation}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="id-divider"></div>

                                {/* Instructions */}
                                <div className="id-instructions-section">
                                    <h3 className="id-section-title">Interview Instructions</h3>
                                    <ul className="id-instructions-list">
                                        {interview.instructions.map((inst, index) => (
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
