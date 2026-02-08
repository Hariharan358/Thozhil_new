import { useState, useEffect, useCallback } from 'react';
import { internshipsApi, type Application } from '@/api/internships.api';

/**
 * Purpose: "Recruiter Global Applications Manager"
 * - Fetches and displays all internship applications received by the recruiter across all internships.
 * - Provides filtering and sorting capabilities for easy management.
 * 
 * Usages:
 * - `RecruiterApplicationsPage`
 */
export const useAllRecruiterApplications = () => {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [applications, setApplications] = useState<Application[]>([]);

    const fetchAllApplications = useCallback(async () => {
        try {
            setLoading(true);
            setError(null);
            const response = await internshipsApi.getRecruiterApplicationsGlobal();
            setApplications(response.data.data);
        } catch (err: any) {
            console.error('Error fetching recruiter applications:', err);
            setError(err.message || 'Failed to fetch all applications');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchAllApplications();
    }, [fetchAllApplications]);

    return {
        loading,
        error,
        applications,
        count: applications.length,
        refetch: fetchAllApplications
    };
};
