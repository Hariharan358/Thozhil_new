import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StudentSidebar from '@/components/dashboard/student/DashboardSidebar';
import '@/styles/dashboard/student-dashboard.css';
import '@/styles/internships/student/student-past-interviews.css';

// 🎯 MOCK DATA
const HISTORY_DATA = [
    {
        id: '1',
        role: 'Software Engineer Intern',
        company: 'Tech Solutions Inc.',
        date: '15 Oct 2023, 10:30 AM',
        status: 'Selected'
    },
    {
        id: '2',
        role: 'Product Manager Intern',
        company: 'Innovate Corp.',
        date: '12 Oct 2023, 02:00 PM',
        status: 'Rejected'
    },
    {
        id: '3',
        role: 'UX Designer Intern',
        company: 'Creative Minds LLC',
        date: '10 Oct 2023, 11:00 AM',
        status: 'Pending'
    },
    {
        id: '4',
        role: 'Data Analyst Intern',
        company: 'Data Insights Co.',
        date: '08 Oct 2023, 03:00 PM',
        status: 'Awaiting Evaluation'
    },
    {
        id: '5',
        role: 'Marketing Intern',
        company: 'Growth Hackers',
        date: '05 Oct 2023, 09:00 AM',
        status: 'No Show'
    }
];

export default function StudentPastInterviewsPage() {
    const navigate = useNavigate();
    const [searchQuery, setSearchQuery] = useState('');

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'Selected': return 'hist-badge selected';
            case 'Rejected': return 'hist-badge rejected';
            case 'Pending': return 'hist-badge pending';
            case 'Awaiting Evaluation': return 'hist-badge awaiting';
            case 'No Show': return 'hist-badge noshow';
            default: return 'hist-badge';
        }
    };

    return (
        <div className="student-dashboard">
            <div className="dashboard-container">
                <StudentSidebar />

                <main className="dashboard-main">
                    <div className="dashboard-content">
                        <div className="past-interviews-container">

                            <h1 className="hist-page-title">Past Interviews History</h1>

                            {/* Filters Bar */}
                            <div className="hist-filters-bar">
                                <div className="hist-search-wrapper">
                                    <span className="material-symbols-outlined hist-search-icon">search</span>
                                    <input
                                        type="text"
                                        className="hist-search-input"
                                        placeholder="Search by Company or Role"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                </div>

                                <div className="hist-filters-right">
                                    <button className="hist-filter-btn">
                                        Sort by: <span>Date</span> <span className="material-symbols-outlined icon-xs">expand_more</span>
                                    </button>
                                    <button className="hist-filter-btn">
                                        Status <span className="material-symbols-outlined icon-xs">expand_more</span>
                                    </button>
                                    <button className="hist-filter-btn">
                                        Company <span className="material-symbols-outlined icon-xs">expand_more</span>
                                    </button>
                                </div>
                            </div>

                            {/* List */}
                            <div className="hist-list">
                                {HISTORY_DATA.map(item => (
                                    <div key={item.id} className="hist-card">
                                        <div className="hist-info-col">
                                            <h3 className="hist-role">{item.role}</h3>
                                            <p className="hist-company">{item.company}</p>
                                            <div className="hist-date-row">
                                                <span className="material-symbols-outlined icon-xs">calendar_month</span>
                                                {item.date}
                                            </div>
                                        </div>

                                        <div className="hist-actions-col">
                                            <span className={getStatusClass(item.status)}>
                                                {item.status}
                                            </span>
                                            <button className="hist-btn-details" onClick={() => navigate(`/dashboard/student/interviews/${item.id}`)}>
                                                View Details
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}
