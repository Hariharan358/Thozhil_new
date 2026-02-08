// Visual layout for viewing applications for a specific internship.
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import '@/styles/internships/recruiter/internship-applications.css';

interface InternshipApplicationsVisualsProps {
    applications: any[]; // Using any to allow mock override cleanly
    internshipTitle: string;
    loading: boolean;
    isGlobal?: boolean;
}

// 🎯 MOCK DATA TO MATCH SCREENSHOT EXACTLY
const MOCK_APPLICANTS = [
    {
        id: '1',
        student: {
            name: 'Priya',
            email: 'priya@gmail.com',
            college: 'IIT Madras',
            degree: 'B.Des, Final Year',
            avatar: 'https://i.pravatar.cc/150?u=priya'
        },
        appliedAt: 'Oct 24, 2023',
        status: 'Shortlisted',
        aiRecommended: true,
        interviewDate: null
    },
    {
        id: '2',
        student: {
            name: 'Rahul',
            email: 'rahul@gmail.com',
            college: 'Anna University',
            degree: 'B.E Computer Science',
            avatar: 'https://i.pravatar.cc/150?u=rahul'
        },
        appliedAt: 'Oct 22, 2023',
        status: 'Under Review',
        aiRecommended: false,
        interviewDate: null
    },
    {
        id: '3',
        student: {
            name: 'Vidhya',
            email: 'vidhya@gmail.com',
            college: 'SRM Institute',
            degree: 'B.Tech IT',
            avatar: 'https://i.pravatar.cc/150?u=vid'
        },
        appliedAt: 'Oct 20, 2023',
        status: 'Applied',
        aiRecommended: false,
        interviewDate: null
    },
    {
        id: '4',
        student: {
            name: 'Karthik R',
            email: 'karthik.r@gmail.com',
            college: 'VIT Vellore',
            degree: 'B.Tech CSE',
            avatar: 'https://i.pravatar.cc/150?u=karthik'
        },
        appliedAt: 'Oct 18, 2023',
        status: 'Rejected',
        aiRecommended: false,
        interviewDate: null
    },
    {
        id: '5',
        student: {
            name: 'Sarah',
            email: 'sarah@gmail.com',
            college: 'Design Academy',
            degree: 'M.Des Interaction Design',
            avatar: 'https://i.pravatar.cc/150?u=sarah'
        },
        appliedAt: 'Oct 25, 2023',
        status: 'Shortlisted',
        aiRecommended: false,
        interviewDate: 'Interview Nov 2'
    }
];

export const InternshipApplicationsVisuals: React.FC<InternshipApplicationsVisualsProps> = () => {
    const [searchQuery, setSearchQuery] = useState('');

    // Override with Mock Data for "Exact UI" request
    const displayApplications = MOCK_APPLICANTS;
    const titleToDisplay = "UI/UX Designer Internship"; // As per screenshot

    const getStatusClass = (status: string) => {
        switch (status) {
            case 'Shortlisted': return 'status-badge shortlisted';
            case 'Under Review': return 'status-badge under-review';
            case 'Applied': return 'status-badge applied';
            case 'Rejected': return 'status-badge rejected';
            default: return 'status-badge';
        }
    };

    return (
        <div className="apps-page-container">
            <header className="apps-page-header">
                <h1 className="apps-title">Applicants for {titleToDisplay}</h1>
                <p className="apps-subtitle">Manage and review student applications</p>
            </header>

            <div className="apps-filters-card">
                <div className="apps-search-wrapper">
                    <span className="material-symbols-outlined apps-search-icon">search</span>
                    <input
                        type="text"
                        className="apps-search-input"
                        placeholder="Search by student name or email"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <div className="apps-filters-right">
                    <button className="apps-filter-btn">
                        Status: <span>All</span> <span className="material-symbols-outlined dropdown-arrow">expand_more</span>
                    </button>
                    <button className="apps-filter-btn">
                        Interview: <span>All</span> <span className="material-symbols-outlined dropdown-arrow">expand_more</span>
                    </button>
                    <button className="apps-filter-btn">
                        Sort by: <span>Latest</span> <span className="material-symbols-outlined sort-icon">sort</span>
                    </button>
                </div>
            </div>

            <div className="apps-table-container">
                <table className="apps-table">
                    <thead>
                        <tr>
                            <th style={{ width: '30%' }}>STUDENT</th>
                            <th style={{ width: '20%' }}>COLLEGE</th>
                            <th style={{ width: '15%' }}>APPLIED DATE</th>
                            <th style={{ width: '20%' }}>STATUS</th>
                            <th style={{ width: '15%' }}>ACTIONS</th>
                        </tr>
                    </thead>
                    <tbody>
                        {displayApplications.map((app) => (
                            <tr key={app.id}>
                                <td>
                                    <div className="student-profile-cell">
                                        <img src={app.student.avatar} alt={app.student.name} className="student-avatar-img" />
                                        <div className="student-info-col">
                                            <div className="student-name-row">
                                                <span className="student-name-text">{app.student.name}</span>
                                                {app.aiRecommended && (
                                                    <span className="ai-badge">
                                                        <span className="material-symbols-outlined ai-icon">auto_awesome</span>
                                                        AI Recommended
                                                    </span>
                                                )}
                                            </div>
                                            <span className="student-email-text">{app.student.email}</span>
                                        </div>
                                    </div>
                                </td>
                                <td>
                                    <div className="college-info-col">
                                        <span className="college-name-text">{app.student.college}</span>
                                        <span className="college-degree-text">{app.student.degree}</span>
                                    </div>
                                </td>
                                <td>
                                    <div className="applied-date-col">
                                        <span className="date-text">{app.appliedAt.split(',')[0]},</span>
                                        <span className="year-text">{app.appliedAt.split(',')[1]}</span>
                                    </div>
                                </td>
                                <td>
                                    <div className="status-col">
                                        <span className={getStatusClass(app.status)}>
                                            {app.status}
                                        </span>
                                        {app.interviewDate && (
                                            <div className="interview-date">
                                                <span className="bullet">•</span> {app.interviewDate}
                                            </div>
                                        )}
                                    </div>
                                </td>
                                <td>
                                    <div className="actions-col">
                                        <button className="action-icon-btn">
                                            <span className="material-symbols-outlined">description</span>
                                        </button>
                                        <Link to={`/dashboard/recruiter/applications/${app.id}`} className="btn-view-details">
                                            View Details
                                        </Link>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="apps-table-footer">
                    <span className="showing-text">Showing 1-5 of 42 applicants</span>
                    <div className="pagination-controls">
                        <button className="page-btn"><span className="material-symbols-outlined">chevron_left</span></button>
                        <button className="page-btn"><span className="material-symbols-outlined">chevron_right</span></button>
                    </div>
                </div>
            </div>
        </div>
    );
};
