import { api } from "./base.api";

export interface RecruiterProfile {
    id: string;
    fullName?: string;
    companyName: string | null;
    city: string | null;
    state: string | null;
    companyDescription: string | null;
    companyWebsite: string | null;
    professionalTitle: string | null;
    linkedinUrl?: string;
    twitterUrl?: string;

    // Stats
    studentsHired?: number;
    activePostings?: number;
    retentionRate?: number;
    yearsOfExperience?: number;
    completionPercentage?: number;
    isRichProfile?: boolean;

    // Arrays
    hiringRoles?: string[];
    achievements?: {
        id: string;
        label: string;
        icon: string;
        colorClass: string;
    }[];
    engagements?: {
        id: string;
        title: string;
        subtitle: string;
        status: 'UPCOMING' | 'COMPLETED';
        icon: string;
    }[];
}

export const usersApi = {
    getRecruiterProfile: (id: string) =>
        api.get<{ data: RecruiterProfile }>(`/users/recruiters/${id}`),

    getStudentProfile: (id: string) =>
        api.get(`/users/students/${id}`),
};
