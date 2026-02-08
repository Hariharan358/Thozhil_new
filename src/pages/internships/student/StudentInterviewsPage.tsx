import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentSidebar from '@/components/dashboard/student/DashboardSidebar';
import '@/styles/dashboard/student-dashboard.css';
import '@/styles/internships/student/student-interviews.css';

interface Interview {
    id: string;
    role: string;
    company: string;
    status: string;
    type: string;
    date: string;
    time: string;
    platform: string;
    link: string | null;
}

export default function StudentInterviewsPage() {
    const navigate = useNavigate();
    const [interviews, setInterviews] = useState<Interview[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate API delay
        setTimeout(() => {
            fetch('/data/student/upcoming-interviews.json')
                .then(res => res.json())
                .then(data => {
                    setInterviews(data);
                    setIsLoading(false);
                })
                .catch(err => {
                    console.error('Error loading interviews:', err);
                    setIsLoading(false);
                });
        }, 500);
    }, []);

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'Scheduled': return 'interview-badge scheduled';
            case 'Completed': return 'interview-badge completed';
            case 'Cancelled': return 'interview-badge cancelled';
            default: return 'interview-badge';
        }
    };

    if (isLoading) {
        return (
            <div className="student-dashboard">
                <div className="dashboard-container">
                    <StudentSidebar />
                    <main className="dashboard-main">
                        <div className="dashboard-content flex items-center justify-center h-full">
                            <p>Loading interviews...</p>
                        </div>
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
                                You have {interviews.filter(i => i.status === 'Scheduled').length} upcoming interviews. Good luck!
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
