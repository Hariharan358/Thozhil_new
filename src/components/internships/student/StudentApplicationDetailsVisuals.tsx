import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { type Application } from '@/api/internships.api';
import { ConfirmModal } from '@/components/common/ConfirmModal';
import { uploadApi } from '@/api/upload.api';

interface StudentApplicationDetailsVisualsProps {
    application: Application;
    isWithdrawModalOpen: boolean;
    isWithdrawing: boolean;
    onWithdrawCancel: () => void;
    onWithdrawConfirm: () => void;
    onWithdrawClick: () => void;
    timeAgo: string;
}

export const StudentApplicationDetailsVisuals: React.FC<StudentApplicationDetailsVisualsProps> = ({
    application,
    isWithdrawModalOpen,
    isWithdrawing,
    onWithdrawCancel,
    onWithdrawConfirm,
    onWithdrawClick,
    timeAgo
}) => {
    const navigate = useNavigate();

    // Get company initial for logo
    const companyInitial = (application.internship?.recruiter?.companyName || 'C').substring(0, 2).toUpperCase();

    return (
        <div className="student-app-details-container">
            {/* Breadcrumbs */}
            <div className="student-app-breadcrumb">
                <Link to="/dashboard/student/applications" className="breadcrumb-link">My Applications</Link>
                <span className="breadcrumb-separator">/</span>
                <span className="breadcrumb-current">Application #APP-{application.id.slice(-6).toUpperCase()}</span>
            </div>

            <button onClick={() => navigate(-1)} className="student-back-button">
                <span className="material-symbols-outlined">west</span>
                <span>Back</span>
            </button>

            {/* Main Card */}
            <div className="student-app-card">
                {/* Status Badge */}
                <div className="student-status-badge-wrapper">
                    <span className={`student-status-badge status-${application.status.toLowerCase()}`}>
                        {application.status.replace(/_/g, ' ')}
                    </span>
                </div>

                {/* Company Logo */}
                <div className="student-company-logo">
                    {companyInitial}
                </div>

                {/* Internship Title */}
                <h1 className="student-app-title">{application.internship?.title || 'Position Title'}</h1>

                {/* Role/Position */}
                <p className="student-app-role">{application.internship?.title || 'Backend Engineer'}</p>

                {/* Company Name */}
                <p className="student-app-company">at {application.internship?.recruiter?.companyName || 'Company Name'}</p>

                {/* Meta Info Row */}
                <div className="student-app-meta">
                    <div className="meta-item">
                        <span className="material-symbols-outlined">badge</span>
                        <span>App ID: #{application.id.slice(-5).toUpperCase()}</span>
                    </div>
                    <div className="meta-item">
                        <span className="material-symbols-outlined">schedule</span>
                        <span>Applied {timeAgo}</span>
                    </div>
                </div>

                {/* Contact Information Grid */}
                <div className="student-info-section">
                    <div className="info-grid">
                        <div className="info-item">
                            <label className="info-label">CONTACT EMAIL</label>
                            <div className="info-value">{application.email}</div>
                        </div>
                        <div className="info-item">
                            <label className="info-label">CONTACT PHONE</label>
                            <div className="info-value">{application.phone || 'N/A'}</div>
                        </div>
                    </div>
                </div>

                {/* Stipend and Duration Grid */}
                <div className="student-info-section">
                    <div className="info-grid">
                        <div className="info-item">
                            <label className="info-label">STIPEND</label>
                            <div className="info-value">
                                {application.internship?.stipendMin
                                    ? `₹${application.internship.stipendMin.toLocaleString()} - ₹${application.internship.stipendMax?.toLocaleString() || application.internship.stipendMin.toLocaleString()}`
                                    : 'Unpaid'}
                            </div>
                        </div>
                        <div className="info-item">
                            <label className="info-label">DURATION</label>
                            <div className="info-value">
                                {application.internship?.durationValue} {application.internship?.durationUnit === 'MONTHS' ? 'Month' : 'Week'}{application.internship?.durationValue && application.internship.durationValue > 1 ? 's' : ''}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Submitted Materials */}
                <div className="student-materials-section">
                    <label className="info-label">YOUR SUBMITTED MATERIALS</label>
                    {application.resumeUrl && (
                        <a
                            href={uploadApi.getFileUrl(application.resumeUrl)}
                            target="_blank"
                            rel="noreferrer"
                            className="material-link"
                        >
                            <span className="material-symbols-outlined">description</span>
                            <span>Resume.pdf</span>
                        </a>
                    )}
                </div>

                {/* Cover Letter */}
                {application.coverLetter && (
                    <div className="student-cover-section">
                        <label className="info-label">YOUR COVER LETTER / NOTE</label>
                        <div className="cover-text">"{application.coverLetter}"</div>
                    </div>
                )}

                {/* Recruiter Feedback */}
                {application.remarks && (
                    <div className="student-feedback-section">
                        <label className="info-label">RECRUITER FEEDBACK</label>
                        <div className="feedback-text">{application.remarks}</div>
                    </div>
                )}

                {/* Action Buttons */}
                <div className="student-app-actions">
                    <button
                        className="btn-back-to-post"
                        onClick={() => navigate(`/dashboard/student/internships/${application.internshipId}`)}
                    >
                        Back to Internship Post
                    </button>
                    <button
                        className="btn-withdraw"
                        onClick={onWithdrawClick}
                        disabled={isWithdrawing}
                    >
                        <span className="material-symbols-outlined">
                            {isWithdrawing ? 'progress_activity' : 'cancel'}
                        </span>
                        <span>{isWithdrawing ? 'Withdrawing...' : 'Withdraw Application'}</span>
                    </button>
                </div>
            </div>

            <ConfirmModal
                isOpen={isWithdrawModalOpen}
                title="Withdraw Application?"
                message="Are you sure you want to withdraw your application? This action cannot be undone and you'll need to reapply if you change your mind."
                confirmLabel="Withdraw"
                cancelLabel="Cancel"
                onConfirm={onWithdrawConfirm}
                onCancel={onWithdrawCancel}
            />
        </div>
    );
};
