import { useState, useCallback } from "react";
import { onboardingApi } from "@/api/onboarding.api";
import { useAuth } from "@/context/AuthContext";

/**
 * Purpose: "Recruiter Professional Title Manager"
 * - Manages the form state for the recruiter's Professional Title (e.g. "HR Manager").
 * - Handles simple single-field validation and submission.
 * 
 * Used in:
 * - ProfessionalPage.tsx
 */
export function useRecruiterProfessional() {
    const { refreshAuth } = useAuth();
    const [professionalTitle, setProfessionalTitle] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async () => {
        if (!professionalTitle.trim()) {
            setError("Professional title is required");
            return;
        }

        try {
            setIsSubmitting(true);
            setError(null);

            await onboardingApi.saveRecruiterProfessional({
                professionalTitle
            });

            await refreshAuth();
        } catch (err: any) {
            const msg = err.response?.data?.message || "Failed to save professional details";
            setError(msg);
            throw new Error(msg);
        } finally {
            setIsSubmitting(false);
        }
    }, [professionalTitle, refreshAuth]);

    return {
        professionalTitle,
        setProfessionalTitle,
        handleSubmit,
        isSubmitting,
        error,
        canContinue: !!professionalTitle && professionalTitle.trim().length > 0
    };
}
