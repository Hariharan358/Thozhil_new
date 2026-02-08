import React from 'react';
import { useNavigate } from 'react-router-dom';
import RecruiterSidebar from '@/components/dashboard/recruiter/RecruiterSidebar'; // Adjust path if needed
import '@/styles/dashboard/recruiter-dashboard.css'; // For layout
import '@/styles/internships/recruiter/recruiter-schedule-interview.css';

export default function RecruiterScheduleInterviewPage() {
    const navigate = useNavigate();
    const [selectedDate, setSelectedDate] = React.useState<number>(5);

    const handleDateClick = (day: number) => {
        setSelectedDate(day);
    };

    // 🎯 MOCK DATA
    const mockApplicant = {
        name: 'Sundar',
        avatar: 'https://ui-avatars.com/api/?name=Sundar&background=0D8ABC&color=fff',
        status: 'Shortlisted',
        role: 'Frontend Intern',
        company: 'Thozhil Company'
    };

    // Calendar Grid Mock
    const days = Array.from({ length: 31 }, (_, i) => i + 1);

    return (
        <div className="recruiter-dashboard-container">
            <RecruiterSidebar />

            <main className="recruiter-main">
                <div className="recruiter-schedule-container">

                    {/* Page Header */}
                    <div className="schedule-header">
                        <h1 className="sch-title">Schedule Interview</h1>
                        <p className="sch-subtitle">Set interview details for the selected applicant</p>
                    </div>

                    {/* Main Card */}
                    <div className="schedule-card">

                        {/* Applicant Header */}
                        <div className="applicant-header">
                            <div className="applicant-info">
                                <img src={mockApplicant.avatar} alt={mockApplicant.name} className="applicant-avatar" />
                                <div className="applicant-details">
                                    <div className="applicant-name-row">
                                        <h3 className="applicant-name">{mockApplicant.name}</h3>
                                        <span className="badge-shortlisted">{mockApplicant.status}</span>
                                    </div>
                                    <p className="applicant-role">{mockApplicant.role} • {mockApplicant.company}</p>
                                </div>
                            </div>
                            <div className="header-actions">
                                <button className="btn-icon-circle">
                                    <span className="material-symbols-outlined">visibility</span>
                                </button>
                                <button className="btn-icon-circle">
                                    <span className="material-symbols-outlined">download</span>
                                </button>
                            </div>
                        </div>

                        <div className="schedule-body">

                            {/* Left: Calendar */}
                            <div className="schedule-col-left">
                                <label className="section-label">Select Date</label>
                                <div className="custom-calendar">
                                    <div className="cal-header">
                                        <button className="btn-cal-nav">
                                            <span className="material-symbols-outlined">chevron_left</span>
                                        </button>
                                        <span className="cal-month">October 2023</span>
                                        <button className="btn-cal-nav">
                                            <span className="material-symbols-outlined">chevron_right</span>
                                        </button>
                                    </div>
                                    <div className="cal-grid">
                                        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(d => (
                                            <div key={d} className="cal-day-name">{d}</div>
                                        ))}
                                        {/* Mock Empty slots for start of month */}
                                        {/* Assuming Oct 1st is Sunday for mock match with screenshot where 5th is Thursday? No, screenshot 5th is Sunday/Monday?
                                           Screenshot: 5 is blue circle. Column is 1st col (S).
                                           So 1st must be Wednesday? No.
                                           If 5 is selected and is S (Sunday).
                                        */}
                                        <div className="cal-date empty"></div>
                                        <div className="cal-date empty"></div>
                                        <div className="cal-date empty"></div>
                                        <div className="cal-date empty"></div>

                                        {days.map(d => (
                                            <div
                                                key={d}
                                                className={`cal-date ${selectedDate === d ? 'selected' : ''}`}
                                                onClick={() => handleDateClick(d)}
                                            >
                                                {d}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Right: Form */}
                            <div className="schedule-col-right">
                                {/* Time Row */}
                                <div className="time-row">
                                    <div className="form-group">
                                        <label className="section-label">Start Time</label>
                                        <div className="input-wrapper">
                                            <span className="material-symbols-outlined">schedule</span>
                                            <input type="text" className="form-input" defaultValue="10:00 AM" />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="section-label">End Time</label>
                                        <div className="input-wrapper">
                                            <span className="material-symbols-outlined">schedule</span>
                                            <input type="text" className="form-input" defaultValue="11:00 AM" />
                                        </div>
                                    </div>
                                </div>

                                {/* Mode */}
                                <div className="form-group">
                                    <label className="section-label">Interview Mode</label>
                                    <div className="input-wrapper">
                                        <span className="material-symbols-outlined input-icon">videocam</span>
                                        <select className="form-select" defaultValue="Google Meet">
                                            <option>Google Meet</option>
                                            <option>Zoom</option>
                                            <option>Microsoft Teams</option>
                                            <option>Phone Call</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Meeting Link */}
                                <div className="form-group">
                                    <label className="section-label">Meeting Link</label>
                                    <div className="input-wrapper">
                                        <span className="material-symbols-outlined">link</span>
                                        <input type="text" className="form-input" placeholder="Paste meeting URL here..." />
                                    </div>
                                </div>

                                {/* Notes */}
                                <div className="form-group">
                                    <label className="section-label">Notes <span style={{ fontWeight: 400, color: '#94a3b8' }}>(Optional)</span></label>
                                    <textarea className="form-textarea" placeholder="Add any instructions for the candidate..."></textarea>
                                </div>
                            </div>

                        </div>

                        {/* Footer Actions */}
                        <div className="schedule-footer">
                            <button className="btn-cancel" onClick={() => navigate(-1)}>Cancel</button>
                            <button className="btn-schedule">
                                Schedule Interview
                                <span className="material-symbols-outlined" style={{ fontSize: '1.25rem' }}>arrow_forward</span>
                            </button>
                        </div>

                    </div>
                </div>
            </main>
        </div>
    );
}
