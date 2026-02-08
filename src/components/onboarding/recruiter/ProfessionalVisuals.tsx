// Component: ProfessionalVisuals
// Purpose: UI for Recruiter Professional Title step. Handles Job Title input.
import "@/styles/onboarding/recruiter-identity.css";
import ProgressBar from "@/components/onboarding/shared/ProgressBar";

interface ProfessionalVisualsProps {
    professionalTitle: string;
    onUpdateTitle: (title: string) => void;
    onContinue: () => void;
    canContinue: boolean;
    isSubmitting: boolean;
    error: string | null;
    currentStep: number;
    totalSteps: number;
}

const ProfessionalVisuals = ({
    professionalTitle,
    onUpdateTitle,
    onContinue,
    canContinue,
    isSubmitting,
    error,
    currentStep,
    totalSteps
}: ProfessionalVisualsProps) => {
    return (
        <div className="rec-root">
            <div className="fixed-bg"></div>

            <main className="rec-main">
                {/* Decorative Items */}
                <div className="decor-item decor-1">
                    <div className="decor-box">
                        <div className="decor-blur bg-blue-100"></div>
                        <div className="decor-content">
                            {/* Person Search Icon */}
                            <span className="material-symbols-outlined text-[#2e74ff] text-4xl">person_search</span>
                        </div>
                    </div>
                </div>
                <div className="decor-item decor-2">
                    <div className="decor-box">
                        <div className="decor-blur bg-purple-100"></div>
                        <div className="decor-content">
                            {/* Verified Icon */}
                            <span className="material-symbols-outlined text-[#8b5cf6] text-3xl">verified</span>
                        </div>
                    </div>
                </div>

                {/* Main Card Container */}
                <div className="rec-card">
                    <div className="rec-card-header">
                        {/* Progress Bar */}
                        <div className="rec-progress-wrapper">
                            <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
                        </div>
                        {/* Title Section */}
                        <div className="title-section">
                            <h1>Let's build your recruiter profile</h1>
                            <p>To give you the best experience, we need to know your professional role.</p>
                        </div>
                    </div>

                    <div className="rec-form-body">
                        {/* Error Message Display */}
                        {error && (
                            <div className="error-message" style={{
                                color: '#ef4444',
                                backgroundColor: '#fee2e2',
                                padding: '0.75rem 1rem',
                                borderRadius: '0.75rem',
                                fontSize: '0.875rem',
                                fontWeight: '600',
                                textAlign: 'center'
                            }}>
                                {error}
                            </div>
                        )}

                        {/* Job Title Input */}
                        <div className="input-block">
                            <label htmlFor="job-title">Professional Job Title</label>
                            <div className="relative-field">
                                <span className="material-symbols-outlined field-icon">badge</span>
                                <input
                                    id="job-title"
                                    type="text"
                                    className="rec-input"
                                    placeholder="e.g. HR Manager, Talent Acquisition"
                                    value={professionalTitle}
                                    onChange={(e) => onUpdateTitle(e.target.value)}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Footer Action Buttons */}
                    <div className="rec-card-footer">
                        <button
                            style={{ margin: "auto", display: "flex", justifyContent: "center" }}
                            className="submit-action"
                            onClick={onContinue}
                            disabled={!canContinue || isSubmitting}
                        >
                            <span>{isSubmitting ? "Saving..." : "Continue"}</span>
                            {!isSubmitting && <span className="material-symbols-outlined btn-icon">arrow_forward</span>}
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ProfessionalVisuals;
