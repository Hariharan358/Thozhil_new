import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentEducation } from "@/hooks/onboarding/student/useStudentEducation";
import EducationVisuals from "@/components/onboarding/student/EducationVisuals";
import { ONBOARDING_ROUTES } from "@/routes/onboardingRouteMap";

export default function EducationPage() {
    const navigate = useNavigate();
    const { formData, updateField, handleSubmit, isSubmitting, error, canContinue } = useStudentEducation();
    const [isNavigating, setIsNavigating] = useState(false);

    const handleContinue = async () => {
        try {
            // Execute the hook's submit logic (which handles API calls and existing-step conflicts)
            await handleSubmit();

            // If successful, lock the UI to prevent double-clicks
            setIsNavigating(true);

            // Navigate to the next step
            navigate(ONBOARDING_ROUTES.STUDENT_SKILLS);

        } catch (e) {
            // If the hook throws an error (validation or critical API failure), unlock the UI
            setIsNavigating(false);
        }
    };

    return (
        <EducationVisuals
            data={formData}
            onUpdateField={updateField}
            onContinue={handleContinue}
            currentStep={1}
            totalSteps={3}
            // Lock buttons if we are submitting to API or transitioning page
            isSubmitting={isSubmitting || isNavigating}
            error={error}
            canContinue={canContinue}
        />
    );
}
