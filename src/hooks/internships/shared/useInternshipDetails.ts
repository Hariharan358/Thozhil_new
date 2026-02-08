import { useState, useEffect, useCallback } from 'react';
import { internshipsApi, type Internship } from '@/api/internships.api';

/**
 * Purpose: "Shared Internship Details Fetcher"
 * - Fetches detailed data for a specific internship by ID.
 * - Used by both Student and Recruiter views to display internship specifics.
 * - Exposes loading, error, and refetch capabilities.
 * 
 * Usages:
 * - Exported via `src/hooks/internships/index.ts`
 * - Consumed by pages needing full internship details (e.g., Internship Details Page).
 */
export const useInternshipDetails = (id: string | undefined) => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [internship, setInternship] = useState<Internship | null>(null);

    const fetchInternship = useCallback(async () => {
        if (!id) return;

        setLoading(true);
        setError(null);
        try {
            const response = await internshipsApi.getInternshipById(id);
            setInternship(response.data.data);
        } catch (err: any) {
            setError(err.message || "Failed to fetch internship details");
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchInternship();
    }, [fetchInternship]);

    return {
        loading,
        error,
        internship,
        refetch: fetchInternship
    };
};
