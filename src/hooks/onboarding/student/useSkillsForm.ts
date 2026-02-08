import { useState } from "react";
import { onboardingApi } from "@/api/onboarding.api";
import { useAuth } from "@/context/AuthContext";

import { SUGGESTED_CATEGORIES } from "@/utils/skillsData";

/**
 * Purpose: "Student Skills Onboarding Manager"
 * - Manages the state for selecting skills during the onboarding process.
 * - Enforces validation (e.g., minimum 3 skills required).
 * - Handles data submission via the Onboarding API.
 * 
 * Used in:
 * - SkillsPage.tsx (The main onboarding page wrapper).
 * - SkillsVisuals.tsx (The UI component displaying categories and chips).
 */
export const useSkillsForm = (onSuccess?: () => void) => {
    const { refreshAuth } = useAuth();
    const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const toggleSkill = (skill: string) => {
        setSelectedSkills((prev) =>
            prev.includes(skill)
                ? prev.filter(s => s !== skill)
                : [...prev, skill]
        );
        if (error) setError(null);
    };

    const canContinue = selectedSkills.length >= 3;

    const handleSubmit = async () => {
        if (!canContinue) {
            setError("Please select at least 3 skills to continue.");
            return;
        }

        setIsSubmitting(true);
        setError(null);

        try {
            await onboardingApi.saveStudentSkills({ skills: selectedSkills });
            await refreshAuth();

            if (onSuccess) onSuccess();
        } catch (err: any) {
            const msg = err.response?.data?.message || "Failed to save skills. Please try again.";
            setError(msg);
            console.error("Skills submission error:", err);
        } finally {
            setIsSubmitting(false);
        }
    };

    return {
        selectedSkills,
        searchQuery,
        setSearchQuery,
        toggleSkill,
        canContinue,
        isSubmitting,
        error,
        handleSubmit,
        categories: SUGGESTED_CATEGORIES
    };
};
