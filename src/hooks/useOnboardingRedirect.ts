
import { type AuthUser } from "@/context/AuthContext";
import { ONBOARDING_ROUTES, getOnboardingPath } from "@/routes/onboardingRouteMap";
import type { NavigateFunction } from "react-router-dom";

/**
 * Determines the correct path a user should be on based on their onboarding state.
 */
export const getOnboardingRedirectPath = (user: AuthUser | null): string => {
    if (!user) return "/login";

    // 1. If onboarding is completed, they go to dashboard
    if (user.onboardingCompleted) {
        return "/dashboard";
    }

    // 2. If no role, they must select one.
    if (!user.role) {
        return ONBOARDING_ROUTES.ROLE_SELECTION;
    }

    // 3. Otherwise, send them to their specific onboarding step
    return getOnboardingPath(user.onboardingStep);
};

/**
 * Purpose: "Centralized Onboarding Navigator"
 * - Determines where a user should go based on their onboarding status (Completed -> Dashboard, Role Missing -> Selection, In Progress -> Specific Step).
 * 
 * Used in:
 * - Login Handlers: LoginForm.tsx, GoogleCallback.tsx (to route user immediately after login).
 * - Route Guards: ProtectedRoute.tsx, PublicRoute.tsx, OnboardingGuard.tsx (to intercept unauthorized access and redirect to the correct step).
 */
export const useOnboardingRedirect = () => {
    const getRedirect = (user: AuthUser | null) => {
        return getOnboardingRedirectPath(user);
    };

    const handleRedirect = (user: AuthUser | null, navigate: NavigateFunction) => {
        const path = getRedirect(user);
        navigate(path, { replace: true });
    };

    return { getRedirect, handleRedirect };
};
