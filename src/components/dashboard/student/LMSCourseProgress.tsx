// Displays the student's current LMS course progress
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../../styles/dashboard/student-dashboard.css';

interface LMSCourseProgressProps {
    courseName?: string;
    progress?: number;
    strokeDashoffset: number;
}

const LMSCourseProgress: React.FC<LMSCourseProgressProps> = ({
    courseName = "Advanced React",
    progress = 65,
    strokeDashoffset
}) => {
    const navigate = useNavigate();

    const handleContinueLearning = () => {
        navigate('#'); // Update with actual LMS route once available
    };

    return (
        <div className="stat-card">
            <h3 className="stat-card-title">LMS Courses</h3>
            <div className="progress-card-center">
                <div className="progress-circle-container">
                    <svg className="progress-circle" width="96" height="96" viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
                        <circle
                            className="progress-circle-bg"
                            cx="18"
                            cy="18"
                            r="16"
                            fill="none"
                            strokeWidth="3"
                        />
                        <circle
                            className="progress-circle-fill"
                            cx="18"
                            cy="18"
                            r="16"
                            fill="none"
                            strokeWidth="3"
                            strokeDasharray={2 * Math.PI * 16}
                            strokeDashoffset={strokeDashoffset}
                        />
                    </svg>
                    <span className="progress-percentage">{progress}%</span>
                </div>
                <p className="progress-label">{courseName}</p>
            </div>
            {/* [VISUAL STATE]: Primary Action. Button to continue learning. */}
            <button className="btn btn-primary btn-sm mt-auto" onClick={handleContinueLearning}>
                <span>Continue Learning</span>
            </button>
        </div>
    );
};

export default LMSCourseProgress;
