import { useNavigate } from 'react-router-dom';
import type { DashboardInterview } from '@/hooks/dashboard/useStudentDashboard';
import '../../../styles/dashboard/student-dashboard.css';

interface InterviewScheduleProps {
    interviews: DashboardInterview[];
}

const InterviewSchedule: React.FC<InterviewScheduleProps> = ({ interviews }) => {
    const navigate = useNavigate();
    const nextInterview = interviews.length > 0 ? interviews[0] : null;

    return (
        <div className="stat-card">
            <h3 className="stat-card-title">Interview Schedule</h3>

            {nextInterview ? (
                <>
                    <div className="stat-card-list">
                        {/* [VISUAL STATE]: Details View. Card showing next interview info. */}
                        <p className="interview-title">{nextInterview.position}</p>
                        <p className="interview-company">{nextInterview.company}</p>
                        <p className="interview-time">
                            {nextInterview.date}, {nextInterview.time}
                        </p>
                    </div>
                    {/* [VISUAL STATE]: Primary Action. Button to join the meeting. */}
                    <button className="btn btn-primary btn-sm mt-auto">
                        <span>Join Meeting</span>
                    </button>
                </>
            ) : (
                <div className="empty-interview-state">
                    <div className="empty-interview-icon">
                        <span className="material-symbols-outlined">calendar_today</span>
                    </div>
                    <p className="empty-interview-text">
                        No interviews scheduled yet. Keep applying!
                    </p>
                    <button className="btn btn-primary btn-sm mt-auto" onClick={() => navigate('/dashboard/student/internships')}>
                        <span>Find Internships</span>
                    </button>
                </div>
            )}

            {interviews.length > 1 && (
                <a href="#" className="stat-card-link-compact" onClick={(e) => e.preventDefault()}>
                    View All ({interviews.length})
                </a>
            )}
        </div>
    );
};

export default InterviewSchedule;
