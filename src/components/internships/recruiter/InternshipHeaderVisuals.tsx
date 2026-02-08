// Header section for the internship details view.
import '../../../styles/internships/recruiter/internship-header.css';

interface InternshipHeaderVisualsProps {
    searchQuery: string;
    onSearchChange: (query: string) => void;
    statusFilter: string;
    onStatusFilterChange: (status: string) => void;
    onAddClick: () => void;
}

export const InternshipHeaderVisuals: React.FC<InternshipHeaderVisualsProps> = ({
    searchQuery,
    onSearchChange,
    statusFilter,
    onStatusFilterChange,
    onAddClick
}) => {
    return (
        <div className="internship-header">
            <div className="header-top">
                <div className="header-text">
                    <h1 className="header-title">My Internships</h1>
                    <p className="header-subtitle">Manage and track your internship postings</p>
                </div>
                {/* [VISUAL STATE]: Primary Action. Button to add a new internship. */}
                <button className="add-internship-btn" onClick={onAddClick}>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                    </svg>
                    Add Internship
                </button>
            </div>

            <div className="header-controls">
                <div className="search-box">
                    {/* [VISUAL STATE]: Search Input. Filters internships list. */}
                    <svg className="search-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5" />
                        <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search internships by title or skills..."
                        value={searchQuery}
                        onChange={(e) => onSearchChange(e.target.value)}
                    />
                </div>

                <div className="filter-box">
                    <svg className="filter-icon" width="20" height="20" viewBox="0 0 20 20" fill="none">
                        <path d="M3 6H17M6 10H14M8 14H12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                    </svg>
                    <select
                        className="filter-select"
                        value={statusFilter}
                        onChange={(e) => onStatusFilterChange(e.target.value)}
                    >
                        <option value="ALL">Status: All</option>
                        <option value="LIVE">Status: Open</option>
                        <option value="DRAFT">Status: Draft</option>
                        <option value="CLOSED">Status: Closed</option>
                    </select>
                </div>
            </div>
        </div>
    );
};
