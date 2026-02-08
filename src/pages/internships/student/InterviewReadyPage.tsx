import React from 'react';
import { useNavigate } from 'react-router-dom';
import '@/styles/internships/student/interview-ready.css';

export default function InterviewReadyPage() {
    const navigate = useNavigate();

    // 🎯 MOCK DATA
    const mockInterview = {
        role: 'UI/UX Designer Internship',
        company: 'Pixel Dynamics Pvt. Ltd',
        date: 'Dec 25, 2024, 10:30 AM PST',
        platform: 'Google Meet'
    };

    return (
        <div className="interview-ready-container">
            <div className="ready-content-wrapper">

                {/* Header */}
                <div className="ready-header">
                    <h1 className="ready-title">Interview — Ready to Join?</h1>
                    <p className="ready-subtitle">Please ensure you have a stable internet connection & camera access enabled.</p>
                </div>

                {/* Info Card */}
                <div className="ready-card">
                    <div className="ready-info-list">

                        {/* Role */}
                        <div className="ready-info-item">
                            <span className="material-symbols-outlined ready-icon">work</span>
                            <div className="ready-text-col">
                                <span className="ready-label">Interview role:</span>
                                <span className="ready-value">{mockInterview.role}</span>
                            </div>
                        </div>

                        {/* Company */}
                        <div className="ready-info-item">
                            <span className="material-symbols-outlined ready-icon">apartment</span>
                            <div className="ready-text-col">
                                <span className="ready-label">Company name:</span>
                                <span className="ready-value">{mockInterview.company}</span>
                            </div>
                        </div>

                        {/* Date & Time */}
                        <div className="ready-info-item">
                            <span className="material-symbols-outlined ready-icon">calendar_month</span>
                            <div className="ready-text-col">
                                <span className="ready-label">Date & Time:</span>
                                <span className="ready-value">{mockInterview.date}</span>
                            </div>
                        </div>

                        {/* Platform */}
                        <div className="ready-info-item">
                            <span className="material-symbols-outlined ready-icon">videocam</span>
                            <div className="ready-text-col">
                                <span className="ready-label">Platform:</span>
                                <span className="ready-value">{mockInterview.platform}</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Actions */}
                <div className="ready-actions">
                    <button className="btn-join-now" onClick={() => window.open('https://meet.google.com', '_blank')}>
                        Join Interview Now
                    </button>
                    <button className="link-test-mic">
                        Test Microphone & Camera
                    </button>
                </div>

            </div>
        </div>
    );
}
