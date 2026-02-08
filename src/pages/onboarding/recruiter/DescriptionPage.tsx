import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRecruiterDescription, type RecruiterDescriptionData } from "@/hooks/onboarding/recruiter/useRecruiterDescription";
import DescriptionVisuals from "@/components/onboarding/recruiter/DescriptionVisuals";
import { ONBOARDING_ROUTES } from "@/routes/onboardingRouteMap";

export default function DescriptionPage() {
    const navigate = useNavigate();
    const { formData, updateField, handleSubmit, isSubmitting, error, canContinue } = useRecruiterDescription();
    const [isNavigating, setIsNavigating] = useState(false);

    const handleContinue = async () => {
        try {
            await handleSubmit();

            setIsNavigating(true);

            navigate(ONBOARDING_ROUTES.COMPLETED);
        } catch (e) {
            setIsNavigating(false);
        }
    };

    return (
        <DescriptionVisuals
            data={formData}
            onUpdateField={(field: keyof RecruiterDescriptionData, value: string) => updateField(field, value)}
            onContinue={handleContinue}
            isSubmitting={isSubmitting || isNavigating}
            error={error}
            canContinue={canContinue}
            charCount={formData.companyDescription.length}
            currentStep={3}
            totalSteps={3}
        />
    );
}
