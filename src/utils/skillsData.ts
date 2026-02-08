export interface SkillCategory {
    id: string;
    label: string;
    icon: string;
    color: string;
    skills: string[];
}

/**
 * Purpose: "Skills Suggestion Data"
 * - Provides static lists of suggested skills categorized by type (Tech, Soft, Trending).
 * - Used to populate auto-suggestions or chips in skill selection UIs.
 * 
 * Usages:
 * - `SkillsSelector.tsx`
 */
export const SUGGESTED_CATEGORIES: SkillCategory[] = [
    {
        id: "trending",
        label: "Trending Now",
        icon: "trending_up",
        color: "#e64980", // pink
        skills: ["UI/UX Design", "Python", "Digital Marketing", "React Native"]
    },
    {
        id: "tech",
        label: "Tech & Development",
        icon: "terminal",
        color: "#228be6", // blue
        skills: ["JavaScript", "Machine Learning", "Cybersecurity", "DevOps", "Java", "C++", "AWS"]
    },
    {
        id: "soft",
        label: "Soft Skills",
        icon: "diversity_3",
        color: "#fab005", // yellow
        skills: ["Public Speaking", "Leadership", "Critical Thinking", "Team Management"]
    }
];
