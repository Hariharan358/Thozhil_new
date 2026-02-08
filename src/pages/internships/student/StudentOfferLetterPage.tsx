import React from 'react';
import { useNavigate } from 'react-router-dom';
import StudentSidebar from '@/components/dashboard/student/DashboardSidebar';
import '@/styles/dashboard/student-dashboard.css';
import '@/styles/internships/student/student-offer-letter.css';

export default function StudentOfferLetterPage() {
    const navigate = useNavigate();

    // 🎯 MOCK DATA
    const mockOffer = {
        company: 'DesignHive Pvt. Ltd.',
        role: 'UI/UX Design Intern',
        logo: 'https://ui-avatars.com/api/?name=DesignHive&background=f1f5f9&color=64748b&size=128', // Placeholder logo
        type: 'Remote',
        stipend: '₹15,000 /month',
        duration: '3 Months',
        joiningDate: '24th July, 2024',
        status: 'Selected'
    };

    return (
        <div className="student-dashboard">
            <div className="dashboard-container">
                <StudentSidebar />

                <main className="dashboard-main">
                    <div className="dashboard-content">

                        <div className="offer-letter-container">

                            {/* Header */}
                            <div className="offer-header">
                                <div className="offer-title-row">
                                    <h1 className="offer-page-title">Offer Letter</h1>
                                    <span className="material-symbols-outlined verified-icon">check_circle</span>
                                </div>
                                <p className="offer-page-subtitle">Congratulations! You have been selected for the internship.</p>
                            </div>

                            {/* Offer Card */}
                            <div className="offer-card">

                                {/* Company Header */}
                                <div className="offer-card-header">
                                    <div className="offer-company-logo">
                                        <span className="material-symbols-outlined logo-icon">apartment</span>
                                    </div>
                                    <div className="offer-company-info">
                                        <h2 className="offer-company-name">{mockOffer.company}</h2>
                                        <p className="offer-role-name">{mockOffer.role}</p>
                                    </div>
                                </div>

                                {/* Details Grid */}
                                <div className="offer-details-grid">
                                    <div className="offer-detail-item">
                                        <span className="offer-label">Internship Type</span>
                                        <span className="offer-value">{mockOffer.type}</span>
                                    </div>
                                    <div className="offer-detail-item">
                                        <span className="offer-label">Stipend</span>
                                        <span className="offer-value">{mockOffer.stipend}</span>
                                    </div>
                                    <div className="offer-detail-item">
                                        <span className="offer-label">Duration</span>
                                        <span className="offer-value">{mockOffer.duration}</span>
                                    </div>
                                    <div className="offer-detail-item">
                                        <span className="offer-label">Joining Date</span>
                                        <span className="offer-value">{mockOffer.joiningDate}</span>
                                    </div>
                                </div>

                                <div className="offer-divider"></div>

                                {/* Status */}
                                <div className="offer-status-section">
                                    <span className="offer-label mb-2 block">Offer Status</span>
                                    <span className="offer-status-badge">
                                        <span className="status-dot"></span>
                                        {mockOffer.status}
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="offer-actions">
                                <button className="btn-download-offer">
                                    Download Offer Letter (PDF)
                                </button>

                                <div className="secondary-actions">
                                    <button className="btn-text" onClick={() => navigate('/dashboard/student/applications')}>
                                        View Applications
                                    </button>
                                    <button className="btn-text" onClick={() => navigate('/dashboard/student')}>
                                        Back to Dashboard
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
