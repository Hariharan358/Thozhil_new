// Main navigation sidebar for the application layout.
import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import SidebarLogo from './SidebarLogo';
import '../../styles/layout/Sidebar.css';

export interface SidebarLink {
    icon: string;
    label: string;
    path: string;
    active?: boolean;
    badge?: number;
}

interface SidebarProps {
    mainLinks: SidebarLink[];
    bottomLinks?: SidebarLink[];
    className?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ mainLinks, bottomLinks = [], className }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsProfileOpen(false);
            }
        };

        if (isProfileOpen) {
            document.addEventListener('mousedown', handleClickOutside);
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, [isProfileOpen]);

    const handleLogout = async () => {
        await logout();
        navigate('/login');
    };

    const isLinkActive = (path: string) => {
        if (path === '#') return false;
        return location.pathname === path;
    };

    return (
        <aside className={className || 'dashboard-sidebar'}>
            <div className="sidebar-nav-container">
                <SidebarLogo />
                <nav className="sidebar-nav">
                    {mainLinks.map((link) => (
                        <Link
                            key={link.label}
                            to={link.path}
                            className={`sidebar-link ${link.active || isLinkActive(link.path) ? 'active' : ''}`}
                        >
                            <span className="material-symbols-outlined">{link.icon}</span>
                            <span>{link.label}</span>
                            {link.badge && <span className="sidebar-badge">{link.badge}</span>}
                        </Link>
                    ))}
                </nav>
            </div>

            <div className="sidebar-bottom">
                {bottomLinks.map((link) => (
                    <Link
                        key={link.label}
                        to={link.path}
                        className={`sidebar-link ${link.active || isLinkActive(link.path) ? 'active' : ''}`}
                    >
                        <span className="material-symbols-outlined">{link.icon}</span>
                        <span>{link.label}</span>
                    </Link>
                ))}


                <div className="sidebar-profile-container" ref={dropdownRef}>
                    <button
                        className={`sidebar-link profile-trigger ${isProfileOpen ? 'active' : ''}`}
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                    >
                        <div
                            className="sidebar-profile-avatar"
                            style={{
                                backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAC9Itld376700jjjrgL2a7TkB7NDsvVj0pJ3Blrv5MlFKT2Mblarp96n4xb8gyZtu8GNGWDtvyyOsGX2Mwg7rJyx1KcTlmu4rD6MRLYPRU64N7qjuS6usVldJKrV-g5OmqoiODQEoMusN0SYAaoBjNC8C7cRCLt6sgdv6gREOJDkVXrQt6D4gpRW_kgP5WjPIlVtyOFJzGcTPAnGibO6AA4x-bdB678Ix1nrYm_Ttm3h6hJqRyV4Ksridng7-rsIMl2R0k8PssB48')`,
                            }}
                        ></div>
                        <span className="sidebar-profile-name">{user?.fullName || 'Profile'}</span>
                        <span className={`material-symbols-outlined profile-chevron ${isProfileOpen ? 'rotate' : ''}`}>
                            expand_more
                        </span>
                    </button>

                    {isProfileOpen && (
                        <div className="sidebar-profile-dropdown">
                            <button
                                className="profile-dropdown-item"
                                onClick={() => navigate(user?.role === 'STUDENT' ? '/dashboard/student/profile' : '/profile/user')}
                            >
                                <span className="material-symbols-outlined">person</span>
                                <span>My Profile</span>
                            </button>
                            <button
                                className="profile-dropdown-item sign-out"
                                onClick={handleLogout}
                            >
                                <span className="material-symbols-outlined">logout</span>
                                <span>Sign Out</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
