import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getOnboardingRedirectPath } from "../hooks/useOnboardingRedirect";

interface ProtectedRouteProps {
    children: React.ReactNode;
}

export default function ProtectedRoute({ children }: ProtectedRouteProps) {
    const { user, isLoading } = useAuth();

    // Show loading state while checking authentication
    if (isLoading) {
        return (
            <div style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "100vh"
            }}>
                Loading...
            </div>
        );
    }

    // Redirect to login if not authenticated

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    // 🔓 BYPASS ONBOARDING FOR MOCK USERS
    const isMockUser = user.email === '231401032@rajalakshmi.edu.in' ||
        user.email === 'recruiter@techsolutions.com';

    if (isMockUser) {
        console.log('[ProtectedRoute] Mock user detected - bypassing onboarding checks');
        return <>{children}</>;
    }

    // Verify onboarding completion
    const correctPath = getOnboardingRedirectPath(user);
    const location = useLocation();

    // If onboarding is NOT complete (correctPath !== "/dashboard")
    if (correctPath !== "/dashboard") {
        // If they are already on an onboarding page, let them through.
        // OnboardingGuard (inside OnboardingRoutes) will handle specific step enforcement.
        if (location.pathname.startsWith("/onboarding")) {
            return <>{children}</>;
        }

        // If they are trying to access dashboard/profile but aren't onboarded, redirect them.
        console.log(`[ProtectedRoute] Bypassing dashboard entry - redirecting to ${correctPath}`);
        return <Navigate to={correctPath} replace />;
    }

    // Render protected content if authenticated
    return <>{children}</>;
}
