import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useStudentDashboard } from '../../hooks/dashboard/useStudentDashboard';
import DashboardSidebar from '../../components/dashboard/student/DashboardSidebar';
import DashboardStats from '../../components/dashboard/student/DashboardStats';
import RecommendedInternships from '../../components/dashboard/student/RecommendedInternships';
import AICareerAssistant from '../../components/dashboard/student/AICareerAssistant';
import NotificationsSidebar from '../../components/dashboard/student/NotificationsSidebar';
import NotificationIcon from '../../components/dashboard/student/NotificationIcon';

import '../../styles/dashboard/student-dashboard.css';

const StudentDashboard: React.FC = () => {
    const { user } = useAuth();
    const {
        appliedInternships,
        recommendedInternships,
        upcomingInterviews,
        profileStrength,
        profileProgressOffset,
        isLoading
    } = useStudentDashboard();

    // Get user's first name
    const getUserFirstName = () => {
        if (!user?.fullName) return 'Student';
        return user.fullName.split(' ')[0];
    };

    if (isLoading) {
        return <div className="loading-state">Loading Dashboard...</div>;
    }

    return (
        <div className="animate-fade-in">
            <div className="student-dashboard">
                <div className="dashboard-container">
                    <DashboardSidebar />

                    <div className="dashboard-main">
                        <main className="dashboard-content">
                            <div className="dashboard-grid">
                                {/* Main Content - Left Column */}
                                <div className="dashboard-left-col">
                                    {/* Welcome Header with Notification Icon */}
                                    <div className="dashboard-header-row">
                                        <div className="dashboard-header-text">
                                            <h1 className="dashboard-title">
                                                Welcome back, {getUserFirstName()}!
                                            </h1>
                                            <p className="dashboard-subtitle">
                                                Track your internship progress, learning journey, and AI-powered career insights.
                                            </p>
                                        </div>
                                        {/* Show notification icon on mobile only */}
                                        <div className="mobile-notification-icon">
                                            <NotificationIcon />
                                        </div>
                                    </div>

                                    {/* Stats Cards */}
                                    <DashboardStats
                                        onboardingProgress={profileStrength}
                                        onboardingStrokeOffset={profileProgressOffset}
                                        applications={appliedInternships}
                                        suggestedInternship={recommendedInternships[0]}
                                        interviews={upcomingInterviews}
                                    />

                                    {/* Recommended Internships (Next 3) */}
                                    {recommendedInternships.length > 1 && (
                                        <RecommendedInternships internships={recommendedInternships.slice(1)} />
                                    )}

                                    {/* AI Career Assistant */}
                                    <AICareerAssistant />
                                </div>

                                {/* Notifications Sidebar - Right Column */}
                                <NotificationsSidebar />
                            </div>
                        </main>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
