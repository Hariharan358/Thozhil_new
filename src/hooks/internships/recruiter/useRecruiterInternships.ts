import { useState, useCallback, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { internshipsApi, type Internship, type InternshipFilters, type PaginatedResponse } from '@/api/internships.api';
import {
    getStatusClass,
    getStatusLabel,
    formatStipend,
    formatDuration,
    getLocationDisplay,
    getApplicantMessage
} from '@/utils/internshipFormatters';
import { type FormattedInternshipCard } from '@/components/internships/recruiter';

/**
 * Purpose: "Recruiter Internships Dashboard Manager"
 * - Manages the dashboard view of all internships posted by the recruiter.
 * - Handles searching, filtering, and pagination of internship listings.
 * - Formats data for display using utility functions.
 * 
 * Usages:
 * - `RecruiterInternshipsPage`
 */
export const useRecruiterInternships = (initialFilters: InternshipFilters = {}) => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<PaginatedResponse<Internship> | null>(null);
    const [filters, setFilters] = useState<InternshipFilters>(initialFilters);

    // UI Local State
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('ALL');

    const fetchMyInternships = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            // 🔓 MOCK USER BYPASS - Check if user is mock recruiter
            const userStr = localStorage.getItem('user');
            const currentUser = userStr ? JSON.parse(userStr) : null;
            const isMockRecruiter = currentUser?.email === 'recruiter@techsolutions.com';

            if (isMockRecruiter) {
                console.log('[useRecruiterInternships] Using mock data for mock recruiter');

                // Create mock internships matching the reference design
                const mockInternships: Internship[] = [
                    {
                        id: 'mock-int-1',
                        title: 'Frontend Developer',
                        domain: 'Engineering',
                        description: 'Build modern web applications',
                        skills: ['React', 'TypeScript', 'CSS'],
                        durationValue: 3,
                        durationUnit: 'MONTHS',
                        stipendMin: 8000,
                        stipendMax: 8000,
                        stipendCurrency: 'INR',
                        stipendPeriod: 'MONTH',
                        internshipType: 'ONSITE',
                        workType: 'FULL_TIME',
                        city: 'Chennai',
                        state: 'TN',
                        status: 'LIVE',
                        requirements: [],
                        responsibilities: [],
                        openings: 2,
                        applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        recruiter: {
                            id: 'mock-recruiter',
                            companyName: 'Thozhil Platform'
                        },
                        _count: { applications: 14 }
                    },
                    {
                        id: 'mock-int-2',
                        title: 'Product Designer',
                        domain: 'Design',
                        description: 'Create beautiful user interfaces',
                        skills: ['Figma', 'UI/UX', 'Prototyping'],
                        durationValue: 6,
                        durationUnit: 'MONTHS',
                        stipendMin: 12000,
                        stipendMax: 12000,
                        stipendCurrency: 'INR',
                        stipendPeriod: 'MONTH',
                        internshipType: 'REMOTE',
                        workType: 'FULL_TIME',
                        city: null,
                        state: null,
                        status: 'DRAFT',
                        requirements: [],
                        responsibilities: [],
                        openings: 1,
                        applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        recruiter: {
                            id: 'mock-recruiter',
                            companyName: 'Thozhil Platform'
                        },
                        _count: { applications: 0 }
                    },
                    {
                        id: 'mock-int-3',
                        title: 'Backend Engineer',
                        domain: 'Engineering',
                        description: 'Build scalable APIs',
                        skills: ['Node.js', 'PostgreSQL', 'REST'],
                        durationValue: 3,
                        durationUnit: 'MONTHS',
                        stipendMin: 10000,
                        stipendMax: 10000,
                        stipendCurrency: 'INR',
                        stipendPeriod: 'MONTH',
                        internshipType: 'ONSITE',
                        workType: 'FULL_TIME',
                        city: 'Coimbatore',
                        state: 'TN',
                        status: 'CLOSED',
                        requirements: [],
                        responsibilities: [],
                        openings: 1,
                        applicationDeadline: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        recruiter: {
                            id: 'mock-recruiter',
                            companyName: 'Thozhil Platform'
                        },
                        _count: { applications: 156 }
                    },
                    {
                        id: 'mock-int-4',
                        title: 'Digital Marketing',
                        domain: 'Marketing',
                        description: 'Drive social media campaigns',
                        skills: ['SEO', 'Social Media', 'Analytics'],
                        durationValue: 2,
                        durationUnit: 'MONTHS',
                        stipendMin: 15000,
                        stipendMax: 15000,
                        stipendCurrency: 'INR',
                        stipendPeriod: 'MONTH',
                        internshipType: 'ONSITE',
                        workType: 'FULL_TIME',
                        city: 'Bangalore',
                        state: 'KA',
                        status: 'LIVE',
                        requirements: [],
                        responsibilities: [],
                        openings: 3,
                        applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        recruiter: {
                            id: 'mock-recruiter',
                            companyName: 'Thozhil Platform'
                        },
                        _count: { applications: 3 }
                    },
                    {
                        id: 'mock-int-5',
                        title: 'HR Generalist',
                        domain: 'Human Resources',
                        description: 'Support recruitment and onboarding',
                        skills: ['Recruitment', 'Communication', 'MS Office'],
                        durationValue: 6,
                        durationUnit: 'MONTHS',
                        stipendMin: 10000,
                        stipendMax: 10000,
                        stipendCurrency: 'INR',
                        stipendPeriod: 'MONTH',
                        internshipType: 'ONSITE',
                        workType: 'FULL_TIME',
                        city: 'Mumbai',
                        state: 'MH',
                        status: 'LIVE',
                        requirements: [],
                        responsibilities: [],
                        openings: 2,
                        applicationDeadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
                        createdAt: new Date().toISOString(),
                        updatedAt: new Date().toISOString(),
                        recruiter: {
                            id: 'mock-recruiter',
                            companyName: 'Thozhil Platform'
                        },
                        _count: { applications: 8 }
                    }
                ];

                setData({
                    internships: mockInternships,
                    total: mockInternships.length,
                    page: 1,
                    totalPages: 1
                });
                setLoading(false);
                return;
            }

            // Backend automatically masks for recruiter's own posts
            const response = await internshipsApi.getAllInternships(filters);
            setData(response.data);
        } catch (err: any) {
            console.error('Failed to fetch internships:', err);
            setError(err.message || "Failed to fetch your internships");
        } finally {
            setLoading(false);
        }
    }, [filters]);

    useEffect(() => {
        fetchMyInternships();
    }, [fetchMyInternships]);

    // 1. Filter Logic (Done on frontend for now for better UX on search)
    const filteredInternships = useMemo(() => {
        const rawList = data?.internships || [];
        let filtered = rawList;

        if (searchQuery.trim()) {
            const query = searchQuery.toLowerCase();
            filtered = filtered.filter(internship =>
                internship.title.toLowerCase().includes(query) ||
                internship.domain.toLowerCase().includes(query) ||
                internship.skills?.some(skill => skill.toLowerCase().includes(query))
            );
        }

        if (statusFilter !== 'ALL') {
            filtered = filtered.filter(internship => internship.status === statusFilter);
        }

        return filtered;
    }, [data?.internships, searchQuery, statusFilter]);

    // 2. Formatting Logic (Pure visual mapping)
    const formattedInternships = useMemo((): FormattedInternshipCard[] => {
        return filteredInternships.map(internship => ({
            internship,
            statusClass: getStatusClass(internship.status),
            statusLabel: getStatusLabel(internship.status),
            locationDisplay: getLocationDisplay(internship),
            stipendDisplay: formatStipend(internship),
            durationDisplay: formatDuration(internship),
            applicantCount: internship._count?.applications || 0,
            applicantMessage: getApplicantMessage(internship._count?.applications || 0, internship.status)
        }));
    }, [filteredInternships]);

    // Actions
    const updateFilters = (newFilters: Partial<InternshipFilters>) => {
        setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
    };

    const setPage = (page: number) => {
        setFilters(prev => ({ ...prev, page }));
    };

    return {
        // Data states
        loading,
        error,
        internships: filteredInternships,
        formattedInternships,
        isFirstTime: !loading && (data?.total || 0) === 0 && !searchQuery && statusFilter === 'ALL',

        // Pagination
        total: data?.total || 0,
        page: data?.page || 1,
        totalPages: data?.totalPages || 1,

        // Filter actions/state
        searchQuery,
        setSearchQuery,
        statusFilter,
        setStatusFilter,
        updateFilters,
        setPage,
        clearFilters: () => {
            setSearchQuery('');
            setStatusFilter('ALL');
        },

        // Navigation actions
        handleCreate: () => navigate('/dashboard/recruiter/internships/new'),
        handleEdit: (id: string) => navigate(`/dashboard/recruiter/internships/${id}/edit`),
        handleView: (id: string) => navigate(`/dashboard/recruiter/internships/${id}`),

        refetch: fetchMyInternships
    };
};
