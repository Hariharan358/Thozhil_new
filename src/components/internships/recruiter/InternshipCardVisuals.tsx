// Presentational component for an internship card in the recruiter view.
import type { Internship } from '../../../api/internships.api';
import '../../../styles/internships/recruiter/internship-card.css';

interface InternshipCardVisualsProps {
    internship: Internship;
    statusClass: string;
    statusLabel: string;
    locationDisplay: string;
    stipendDisplay: string;
    durationDisplay: string;
    applicantCount: number;
    applicantMessage: string;
    onEdit: (id: string) => void;
    onView: (id: string) => void;
}

export const InternshipCardVisuals: React.FC<InternshipCardVisualsProps> = ({
    internship,
    statusClass,
    statusLabel,
    locationDisplay,
    stipendDisplay,
    durationDisplay,
    applicantCount,
    applicantMessage,
    onEdit,
    onView
}) => {
    // Determine button text and action based on status
    const isDraft = internship.status === 'DRAFT';
    const isClosed = internship.status === 'CLOSED';

    const actionButtonText = isDraft ? 'Continue Editing' : 'View';
    const actionButtonAction = isDraft ? onEdit : onView;

    // Determine applicant display text
    const applicantDisplayText = isDraft
        ? 'Not Published'
        : applicantCount === 0
            ? 'No applicants yet'
            : applicantMessage;

    return (
        <div className={`internship-card ${statusClass}`}>
            {/* Header Section */}
            <div className="card-header">
                <div className="card-title-row">
                    <h3 className="card-title">{internship.title}</h3>
                    <span className={`status-badge status-${statusClass}`}>
                        {statusLabel === 'Open' && '● Open'}
                        {statusLabel === 'Draft' && '✏️ Draft'}
                        {statusLabel === 'Closed' && '● Closed'}
                    </span>
                </div>
                <p className="card-company">{internship.recruiter.companyName || 'Thozhil Platform'}</p>
            </div>

            {/* Details Section */}
            <div className="card-details">
                {/* Location */}
                <div className="detail-item">
                    <svg className="detail-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M8 8C9.1 8 10 7.1 10 6C10 4.9 9.1 4 8 4C6.9 4 6 4.9 6 6C6 7.1 6.9 8 8 8Z" fill="currentColor" />
                        <path d="M8 2C5.24 2 3 4.24 3 7C3 9.85 5.92 13.21 7.35 14.79C7.71 15.19 8.29 15.19 8.65 14.79C10.08 13.21 13 9.85 13 7C13 4.24 10.76 2 8 2Z" fill="currentColor" opacity="0.4" />
                    </svg>
                    <span>{locationDisplay}</span>
                </div>

                {/* Stipend */}
                <div className="detail-item">
                    <svg className="detail-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M14 3H2C1.45 3 1 3.45 1 4V12C1 12.55 1.45 13 2 13H14C14.55 13 15 12.55 15 12V4C15 3.45 14.55 3 14 3Z" fill="currentColor" opacity="0.4" />
                        <circle cx="8" cy="8" r="2" fill="currentColor" />
                    </svg>
                    <span>{stipendDisplay}</span>
                </div>

                {/* Duration */}
                <div className="detail-item">
                    <svg className="detail-icon" width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.5" fill="none" />
                        <path d="M8 5V8L10.5 9.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <span>{durationDisplay}</span>
                </div>
            </div>

            {/* Footer Section */}
            <div className="card-footer">
                <div className="applicants-section">
                    <h6 className="applicants-label">APPLICANTS</h6>
                    {!isDraft && applicantCount > 0 ? (
                        <div className="applicant-display">
                            {/* Avatar circles for applicants */}
                            <div className="applicant-avatars">
                                {Array.from({ length: Math.min(applicantCount, 3) }).map((_, i) => (
                                    <div key={i} className="avatar-circle" style={{
                                        backgroundColor: ['#EBF5FF', '#FEF3C7', '#DBEAFE'][i % 3],
                                        color: ['#2D72FF', '#F59E0B', '#3B82F6'][i % 3]
                                    }}>
                                        {String.fromCharCode(65 + i)}
                                    </div>
                                ))}
                                {applicantCount > 3 && (
                                    <div className="avatar-more">+{applicantCount - 3}</div>
                                )}
                            </div>
                            <span className="applicant-count">{applicantMessage}</span>
                        </div>
                    ) : (
                        <span className="applicant-empty">{applicantDisplayText}</span>
                    )}
                </div>

                <div className="action-buttons">
                    {!isClosed && (
                        <button
                            onClick={() => onEdit(internship.id)}
                            className="btn-icon-edit"
                            aria-label="Edit Internship"
                            title="Edit"
                        >
                            <span className="material-symbols-outlined">edit</span>
                        </button>
                    )}
                    <button
                        onClick={() => actionButtonAction(internship.id)}
                        className={`btn-action-primary ${isDraft ? 'btn-draft' : ''}`}
                        aria-label={actionButtonText}
                    >
                        {actionButtonText}
                    </button>
                </div>
            </div>
        </div>
    );
};
