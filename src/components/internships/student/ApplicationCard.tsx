// Card component displaying details of a single application.
import React from 'react';
import { type Application } from '@/api/internships.api';

interface ApplicationCardProps {
    application: Application;
    onAction: (app: Application) => void;
}

export const ApplicationCard: React.FC<ApplicationCardProps> = ({ application, onAction }) => {
    const { internship, status, appliedAt } = application;

    // Status helpers
    const getStatusText = (status: string) => {
        return status.replace(/_/g, ' ').toLowerCase();
    };

    const getStatusClass = (status: string) => {
        return `status-${status.toLowerCase()}`;
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    // Visual logic for button text/style
    const renderActionButton = () => {
        if (status === 'INTERVIEW') {
            return (
                <button
                    className="btn-view-details btn-primary-soft"
                    onClick={() => onAction(application)}
                >
                    View Interview Details
                </button>
            );
        }

        if (status === 'SELECTED') {
            return (
                <button
                    className="btn-view-details btn-primary-soft"
                    onClick={() => onAction(application)}
                >
                    View Offer Letter
                </button>
            );
        }

        // For APPLIED, REJECTED, etc.
        return (
            <button
                className={`btn-view-details ${status === 'APPLIED' ? 'btn-primary-soft' : 'btn-secondary'}`}
                onClick={() => onAction(application)}
            >
                View Details
            </button>
        );
    };

    return (
        <div className="application-card">
            {/* [VISUAL STATE]: Card Header. Role title and application status. */}
            <div className="card-header">
                <div>
                    <h3 className="role-title">{internship?.title || 'Unknown Role'}</h3>
                    <p className="company-name">{internship?.recruiter?.companyName || 'Unknown Company'} - {internship?.city || 'Remote'}</p>
                </div>
                <span className={`status-badge ${getStatusClass(status)}`}>
                    {getStatusText(status)}
                </span>
            </div>

            {/* [VISUAL STATE]: Card Details. Date applied and stipend. */}
            <div className="card-details">
                <div className="detail-item">
                    <span className="material-symbols-outlined detail-icon">calendar_today</span>
                    <span>Applied: {formatDate(appliedAt)}</span>
                </div>
                <div className="detail-item">
                    <span className="material-symbols-outlined detail-icon">payments</span>
                    <span>
                        Stipend: {internship?.stipendMin
                            ? `${internship.stipendCurrency === 'INR' ? '₹' : (internship.stipendCurrency || '$')}${internship.stipendMin.toLocaleString()}`
                            : 'Unpaid'}
                    </span>
                </div>
                <div className="detail-item">
                    <span className="material-symbols-outlined detail-icon">hourglass_empty</span>
                    <span>
                        Duration: {internship?.durationValue} {internship?.durationUnit === 'MONTHS' ? 'Month' : 'Week'}{internship?.durationValue && internship.durationValue > 1 ? 's' : ''}
                    </span>
                </div>
            </div>

            {/* [VISUAL STATE]: Action Buttons. Contextual actions based on status. */}
            <div className="card-actions">
                {renderActionButton()}
            </div>
        </div>
    );
};
