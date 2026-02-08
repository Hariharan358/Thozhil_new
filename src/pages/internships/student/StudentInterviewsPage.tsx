import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentSidebar from '@/components/dashboard/student/DashboardSidebar';
import '@/styles/dashboard/student-dashboard.css';
import '@/styles/internships/student/student-interviews.css';

// 🎯 MOCK DATA
const MOCK_INTERVIEWS = [
    {
        id: '1',
        role: 'Product Design Intern',
        company: 'Innovate Inc.',
        status: 'Scheduled',
        type: 'Online Interview',
        date: 'Oct 26, 2024',
        time: '2:00 PM',
        platform: 'Zoom Meeting',
        link: 'https://zoom.us/j/123456'
    },
    {
        id: '2',
        role: 'Frontend Developer Intern',
        company: 'Tech Solutions Ltd.',
        status: 'Completed',
        type: 'Offline Interview',
        date: 'Oct 22, 2024',
        time: '11:00 AM',
        platform: 'Google Meet',
        link: null
    },
    {
        id: '3',
        role: 'Data Analyst Intern',
        company: 'Data Insights Corp.',
        status: 'Cancelled',
        type: 'Online Interview',
        date: 'Oct 20, 2024',
        time: '4:00 PM',
        platform: 'MS Teams',
        link: null
    }
];

export default function StudentInterviewsPage() {
    const navigate = useNavigate();
    const [interviews] = useState(MOCK_INTERVIEWS);

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'Scheduled': return 'interview-badge scheduled';
            case 'Completed': return 'interview-badge completed';
            case 'Cancelled': return 'interview-badge cancelled';
            default: return 'interview-badge';
        }
    };

    return (
        <div className="student-dashboard">
            <div className="dashboard-container">
                <StudentSidebar />

                <main className="dashboard-main">
                    <div className="dashboard-content">
                        <div className="interviews-container">

                            {/* Header */}
                            <div className="interviews-header">
                                <div>
                                    <h1 className="page-title">Interview Schedule</h1>
                                    <p className="page-subtitle">Track and manage all your upcoming and completed interviews.</p>
                                </div>
                                <button className="btn-history" onClick={() => navigate('/dashboard/student/interviews/history')}>
                                    <span className="material-symbols-outlined">history</span>
                                    Past Interviews
                                </button>
                            </div>

                            {/* Notification Banner */}
                            <div className="interview-notification-banner">
                                You have 3 upcoming interviews. Good luck!
                            </div>

                            {/* Filters */}
                            <div className="interviews-filters-bar">
                                <button className="filter-chip">
                                    Status: <span>All</span> <span className="material-symbols-outlined icon-sm">expand_more</span>
                                </button>
                                <button className="filter-chip">
                                    Platform: <span>All</span> <span className="material-symbols-outlined icon-sm">expand_more</span>
                                </button>
                                <button className="filter-chip">
                                    Date: <span>All Time</span> <span className="material-symbols-outlined icon-sm">calendar_today</span>
                                </button>
                            </div>

                            {/* Grid */}
                            {interviews.length > 0 ? (
                                <div className="interviews-grid">
                                    {interviews.map(interview => (
                                        <div key={interview.id} className="interview-card">
                                            <div className="card-header">
                                                <div className="role-company">
                                                    <h3 className="role-title">{interview.role}</h3>
                                                    <p className="company-name">{interview.company}</p>
                                                </div>
                                                <span className={getStatusClass(interview.status)}>
                                                    {interview.status}
                                                </span>
                                            </div>

                                            <div className="card-body">
                                                <div className="info-row">
                                                    <span className="material-symbols-outlined info-icon">
                                                        {interview.type.toLowerCase().includes('offline') ? 'groups' : 'video_camera_front'}
                                                    </span>
                                                    <span className="info-text">{interview.type}</span>
                                                </div>
                                                <div className="info-row">
                                                    <span className="material-symbols-outlined info-icon">calendar_month</span>
                                                    <span className="info-text">{interview.date}, {interview.time}</span>
                                                </div>
                                                <div className="info-row">
                                                    <span className="material-symbols-outlined info-icon">laptop_mac</span>
                                                    <span className="info-text">{interview.platform}</span>
                                                </div>
                                            </div>

                                            <div className="card-footer">
                                                {interview.status === 'Scheduled' ? (
                                                    <>
                                                        <button className="btn-join" onClick={() => navigate(`/dashboard/student/interviews/${interview.id}/join`)}>
                                                            <span className="material-symbols-outlined btn-icon">login</span>
                                                            Join Meeting
                                                        </button>
                                                        <button className="btn-details" onClick={() => navigate(`/dashboard/student/interviews/${interview.id}`)}>View Details</button>
                                                    </>
                                                ) : (
                                                    <button className="btn-details full-width" onClick={() => navigate(`/dashboard/student/interviews/${interview.id}`)}>View Details</button>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="interviews-empty-state">
                                    <div className="empty-img-placeholder"></div>
                                    <h3>No interviews scheduled yet</h3>
                                    <p>Keep applying and opportunities will appear. Your next big chance is just an application away!</p>
                                    <button className="btn-browse-internships" onClick={() => navigate('/dashboard/student/internships')}>
                                        Browse Internships <span className="material-symbols-outlined">arrow_forward</span>
                                    </button>
                                </div>
                            )}

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
