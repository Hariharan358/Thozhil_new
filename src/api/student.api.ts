import { api } from "./base.api";
import type { Experience, Achievement, Engagement } from "@/hooks/profile/student/useStudentProfile";

export const studentApi = {
    // 1. Full Profile
    getProfile: () => api.get('/students/profile/details'),

    // 2. Basic Profile (Bio, Role, etc.)
    updateBasicProfile: (data: { bio?: string; primaryRole?: string; collegeName?: string; city?: string; linkedinUrl?: string; githubUrl?: string; portfolioUrl?: string; degree?: string; specialization?: string; state?: string }) => api.put('/students/profile/basic', data),

    // 3. Experience
    addExperience: (data: Omit<Experience, 'id' | 'duration'>) => api.post('/students/profile/experience', data),
    updateExperience: (id: string, data: Partial<Experience>) => api.put(`/students/profile/experience/${id}`, data),
    deleteExperience: (id: string) => api.delete(`/students/profile/experience/${id}`),

    // 3. Achievement
    addAchievement: (data: Omit<Achievement, 'id'>) => api.post('/students/profile/achievement', data),
    updateAchievement: (id: string, data: Partial<Achievement>) => api.put(`/students/profile/achievement/${id}`, data),
    deleteAchievement: (id: string) => api.delete(`/students/profile/achievement/${id}`),

    // 4. Engagement
    addEngagement: (data: Omit<Engagement, 'id'>) => api.post('/students/profile/engagement', data),
    updateEngagement: (id: string, data: Partial<Engagement>) => api.put(`/students/profile/engagement/${id}`, data),
    deleteEngagement: (id: string) => api.delete(`/students/profile/engagement/${id}`),
};
