import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentSidebar from '@/components/dashboard/student/DashboardSidebar';
import '@/styles/dashboard/student-dashboard.css';
import '@/styles/internships/student/student-offer-letter.css';

interface OfferData {
    company: string;
    role: string;
    logo: string;
    type: string;
    stipend: string;
    duration: string;
    joiningDate: string;
    status: string;
}

export default function StudentOfferLetterPage() {
    const navigate = useNavigate();
    const [offer, setOffer] = useState<OfferData | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('/data/student/offer-letter.json')
            .then(res => res.json())
            .then(data => {
                setOffer(data);
                setLoading(false);
            })
            .catch(err => {
                console.error('Failed to load offer letter', err);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return (
            <div className="student-dashboard">
                <main className="dashboard-main flex items-center justify-center h-full">
                    Loading offer...
                </main>
            </div>
        );
    }

    if (!offer) {
        return (
            <div className="student-dashboard">
                <main className="dashboard-main flex items-center justify-center h-full">
                    No offer found.
                </main>
            </div>
        );
    }

    return (
        <div className="student-dashboard">
            <div className="dashboard-container">
                <StudentSidebar />

                <main className="dashboard-main">
                    <div className="dashboard-content">
                        <div className="offer-page-container">

                            {/* Header */}
                            <div className="offer-header">
                                <h1 className="offer-page-title">Offer Letter</h1>
                                <p className="offer-page-subtitle">Congratulations! View and download your offer letter below.</p>
                            </div>

                            {/* Card */}
                            <div className="offer-card">
                                <div className="offer-card-top">
                                    <div className="company-info-col">
                                        <img src={offer.logo} alt={offer.company} className="company-logo-lg" />
                                        <div>
                                            <h2 className="company-name-lg">{offer.company}</h2>
                                            <p className="role-title-lg">{offer.role}</p>
                                        </div>
                                    </div>
                                    <div className="status-badge-selected">
                                        <span className="material-symbols-outlined">check_circle</span>
                                        {offer.status}
                                    </div>
                                </div>

                                <div className="offer-details-grid">
                                    <div className="offer-detail-item">
                                        <span className="detail-label">Internship Type</span>
                                        <span className="detail-value">{offer.type}</span>
                                    </div>
                                    <div className="offer-detail-item">
                                        <span className="detail-label">Stipend</span>
                                        <span className="detail-value">{offer.stipend}</span>
                                    </div>
                                    <div className="offer-detail-item">
                                        <span className="detail-label">Duration</span>
                                        <span className="detail-value">{offer.duration}</span>
                                    </div>
                                    <div className="offer-detail-item">
                                        <span className="detail-label">Joining Date</span>
                                        <span className="detail-value">{offer.joiningDate}</span>
                                    </div>
                                </div>

                                <div className="offer-actions">
                                    <button className="btn-download-offer">
                                        <span className="material-symbols-outlined">download</span>
                                        Download Offer Letter (PDF)
                                    </button>
                                    <button className="btn-secondary-action">
                                        View Company Profile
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
