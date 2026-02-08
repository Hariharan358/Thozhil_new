import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { internshipsApi, type Internship } from '@/api/internships.api';

/**
 * Purpose: "Recruiter Internship Details Viewer"
 * - Fetches comprehensive details for a single internship posted by the recruiter.
 * - Includes application statistics (shortlisted, interviews, etc.).
 * - Manages the deletion logic.
 * 
 * Usages:
 * - `RecruiterInternshipDetailsPage`
 */
export const useRecruiterInternshipDetails = (id: string | undefined) => {
    const navigate = useNavigate();
    const [internship, setInternship] = useState<Internship | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

    const fetchData = useCallback(async () => {
        // 🔓 MOCK USER DATA - If ID matches our mock ID
        if (id === 'mock-int-1') {
            setLoading(true);
            // Simulate network delay
            setTimeout(() => {
                setInternship({
                    id: 'mock-int-1',
                    title: 'Frontend Developer Intern',
                    domain: 'Engineering',
                    description: `We are looking for a passionate Frontend Developer intern to join our dynamic engineering team. In this role, you will work closely with our designers and senior developers to build responsive, accessible, and performant web interfaces for our core product suite.\n\nYou will gain hands-on experience with modern JavaScript frameworks, state management libraries, and CI/CD pipelines. This is a unique opportunity to contribute to production-grade code that impacts thousands of users daily.`,
                    skills: ['React.js', 'Tailwind CSS', 'TypeScript', 'Git'],
                    durationValue: 6,
                    durationUnit: 'MONTHS',
                    stipendMin: 15000,
                    stipendMax: 15000,
                    stipendCurrency: 'INR',
                    stipendPeriod: 'MONTH',
                    internshipType: 'REMOTE',
                    workType: 'FULL_TIME',
                    city: 'Chennai',
                    state: 'TN',
                    status: 'LIVE',
                    createdAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString(),
                    openings: 5,
                    requirements: [
                        "Proficiency in HTML, CSS, and JavaScript.",
                        "Experience with React.js and modern frontend tooling.",
                        "Solid understanding of responsive design principles.",
                        "Familiarity with Git and version control workflows.",
                        "Excellent problem-solving and communication skills."
                    ],
                    responsibilities: [
                        "Convert Figma designs into pixel-perfect React components.",
                        "Collaborate on code reviews and participate in daily standups.",
                        "Optimize application performance and ensure cross-browser compatibility.",
                        "Write clean, maintainable, and well-documented code.",
                        "Assist in troubleshooting and debugging production issues."
                    ],
                    recruiter: {
                        id: 'mock-recruiter',
                        companyName: 'TechCorp Solutions',
                        professionalTitle: 'Engineering Team'
                    },
                    stats: {
                        totalApplications: 124,
                        shortlisted: 18,
                        interviews: 8,
                        offersSent: 2
                    }
                } as any); // Cast to match type including 'stats' if missing in base type
                setLoading(false);
            }, 600);
            return;
        }

        if (!id) return;
        try {
            setLoading(true);
            const response = await internshipsApi.getInternshipById(id);
            setInternship(response.data.data);
            setError(null);
        } catch (err: any) {
            console.error('Fetch error:', err);
            setError(err.message || 'Failed to fetch internship details');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleDelete = async () => {
        if (!id) return;
        try {
            await internshipsApi.deleteInternship(id);
            setIsDeleteModalOpen(false);
            navigate('/dashboard/recruiter/internships');
        } catch (err: any) {
            alert(err.message || 'Failed to delete internship');
        }
    };

    const stats = internship?.stats || {
        totalApplications: 0,
        shortlisted: 0,
        interviews: 0,
        offersSent: 0
    };

    return {
        internship,
        loading,
        error,
        stats,
        isDeleteModalOpen,
        setIsDeleteModalOpen,
        handleDelete,
        navigateBack: () => navigate('/dashboard/recruiter/internships'),
        navigateToApplications: () => navigate(`/dashboard/recruiter/internships/${id}/applications`),
        navigateToEdit: () => navigate(`/dashboard/recruiter/internships/${id}/edit`),
        refetch: fetchData
    };
};
