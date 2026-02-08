/**
 * Purpose: "Global App Constants"
 * - Defines system-wide constant values used across the application.
 * - Ensures consistency in strings like user roles.
 * 
 * Usages:
 * - `AuthContext`
 * - `RoleBasedRoute`
 */
export const ROLES = {
    STUDENT: "STUDENT",
    RECRUITER: "RECRUITER",
} as const;

export type RoleType = (typeof ROLES)[keyof typeof ROLES];
