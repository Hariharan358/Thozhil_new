// Visual layout for the student's 'My Applications' page.
import React from 'react';
import { type Application } from '@/api/internships.api';
import { ApplicationCard } from './ApplicationCard';
import { Link } from 'react-router-dom';
import '@/styles/internships/student/my-applications.css';

interface MyApplicationsVisualsProps {
    applications: Application[]; // This is now the already filtered list
    loading: boolean;
    onApplicationAction: (app: Application) => void;
    recruiters: (string | undefined)[];
    locations: (string | undefined)[];
    filters: {
        status: string;
        recruiter: string;
        location: string;
        dateSort: string;
    };
    onFilterChange: {
        setStatus: (status: string) => void;
        setRecruiter: (recruiter: string) => void;
        setLocation: (location: string) => void;
        setDateSort: (sort: string) => void;
    };
}

export const MyApplicationsVisuals: React.FC<MyApplicationsVisualsProps> = ({
    applications,
    loading,
    onApplicationAction,
    recruiters,
    locations,
    filters,
    onFilterChange
}) => {
    if (loading) {
        return (
            /* [VISUAL STATE]: Loading State. Skeletons for application cards. */
            <div className="my-applications-container animate-fade-in">
                <div className="page-header">
                    <h1 className="page-title">My Applications</h1>
                </div>
                <div className="applications-grid">
                    {[1, 2, 3].map(i => (
                        <div key={i} className="application-card skeleton-card"></div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="my-applications-container animate-fade-in">
            <header className="page-header">
                <h1 className="page-title">My Applications</h1>
                {/* [VISUAL STATE]: Primary Action. Button to browse new internships. */}
                <Link to="/dashboard/student/internships" className="btn-new-application">
                    <span className="material-symbols-outlined">add</span>
                    New Application
                </Link>
            </header>

            {/* [VISUAL STATE]: Filters Bar. Controls for filtering applications. */}
            <div className="filters-bar">
                <select
                    className="filter-select"
                    value={filters.status}
                    onChange={(e) => onFilterChange.setStatus(e.target.value)}
                >
                    <option value="ALL">Status</option>
                    <option value="APPLIED">Applied</option>
                    <option value="INTERVIEW">Interview</option>
                    <option value="SELECTED">Selected</option>
                    <option value="REJECTED">Rejected</option>
                </select>

                <select
                    className="filter-select"
                    value={filters.recruiter}
                    onChange={(e) => onFilterChange.setRecruiter(e.target.value)}
                >
                    <option value="ALL">Company</option>
                    {recruiters.map(r => (
                        <option key={String(r)} value={String(r)}>{r}</option>
                    ))}
                </select>

                <select
                    className="filter-select"
                    value={filters.dateSort}
                    onChange={(e) => onFilterChange.setDateSort(e.target.value)}
                >
                    <option value="DESC">Date: Newest</option>
                    <option value="ASC">Date: Oldest</option>
                </select>

                <select
                    className="filter-select"
                    value={filters.location}
                    onChange={(e) => onFilterChange.setLocation(e.target.value)}
                >
                    <option value="ALL">Location</option>
                    {locations.map(l => (
                        <option key={String(l)} value={String(l)}>{l}</option>
                    ))}
                </select>
            </div>

            {applications.length > 0 ? (
                /* [VISUAL STATE]: List View. Grid of application cards. */
                <div className="applications-grid">
                    {applications.map(app => (
                        <ApplicationCard
                            key={app.id}
                            application={app}
                            onAction={onApplicationAction}
                        />
                    ))}
                </div>
            ) : (
                /* [VISUAL STATE]: Empty State. Shown when no applications match or exist. */
                <div className="empty-state">
                    <span className="material-symbols-outlined empty-icon">work_off</span>
                    <p className="empty-text">
                        {filters.status !== 'ALL' || filters.recruiter !== 'ALL' || filters.location !== 'ALL'
                            ? "No applications match your filters."
                            : "You haven't applied to any internships yet."}
                    </p>
                    <Link to="/dashboard/student/internships" className="btn-new-application btn-centered">
                        Browse Internships
                    </Link>
                </div>
            )}
        </div>
    );
};
