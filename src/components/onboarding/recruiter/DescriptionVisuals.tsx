// Component: DescriptionVisuals
// Purpose: UI for Recruiter Company Description step. Handles text area input for company bio.
import "@/styles/onboarding/recruiter-description.css";
import ProgressBar from "@/components/onboarding/shared/ProgressBar";
import type { RecruiterDescriptionData } from "@/hooks/onboarding/recruiter/useRecruiterDescription";

interface DescriptionVisualsProps {
  data: RecruiterDescriptionData;
  onUpdateField: (field: keyof RecruiterDescriptionData, value: string) => void;
  onContinue: () => void;
  canContinue: boolean;
  isSubmitting: boolean;
  error: string | null;
  currentStep: number;
  totalSteps: number;
  charCount: number;
}

const DescriptionVisuals = ({
  data,
  onUpdateField,
  onContinue,
  canContinue,
  isSubmitting,
  error,
  currentStep,
  totalSteps,
  charCount,
}: DescriptionVisualsProps) => {
  return (
    <div className="desc-root">
      <main className="desc-main">
        <div className="bg-blur-1"></div>
        <div className="bg-blur-2"></div>

        <div className="desc-container">
          {/* Decorative Elements */}
          <div className="decor-item decor-1">
            <div className="decor-content">
              {/* Docs Icon */}
              <img src="/icons/docs.png" alt="docs" />
            </div>
          </div>

          <div className="decor-item decor-2">
            <div className="decor-content">
              {/* Star Icon */}
              <img src="/icons/star.png" alt="star" />
            </div>
          </div>

          <div className="desc-card">
            {/* Progress Bar Section */}
            <div className="desc-progress">
              <div className="progress-header">
                <span className="profile-tag">Company Profile</span>
              </div>
              <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
            </div>

            {/* Title Section */}
            <div className="desc-header">
              <h2>Describe your company 📝</h2>
              <p>
                Tell candidates what makes your company great. This is your
                chance to shine!
              </p>
            </div>

            {/* Error Message Display */}
            {error && <div className="error-message">{error}</div>}

            {/* Description Form Input */}
            <div className="desc-group">
              <label className="label-text" htmlFor="description">
                Company Description
              </label>
              <div className="textarea-wrapper">
                <textarea
                  id="description"
                  className="desc-textarea"
                  placeholder="We are a technology company focused on building the future of..."
                  value={data.companyDescription}
                  onChange={(e) => onUpdateField("companyDescription", e.target.value)}
                />
                <div className="char-count">{charCount}/500</div>
              </div>
              <div className="info-box">
                <span className="material-symbols-outlined text-primary text-lg">
                  info
                </span>
                <p>
                  This description will appear on your public profile. Keep it
                  between 50-200 words for best engagement.
                </p>
              </div>
            </div>

            {/* Footer Action Buttons */}
            <div className="desc-footer">
              <div className="btn-row" style={{ justifyContent: "center" }}>
                <button
                  className="complete-btn"
                  onClick={onContinue}
                  disabled={!canContinue || isSubmitting}
                >
                  <span>
                    {isSubmitting ? "Completing..." : "Complete Setup"}
                  </span>
                  {!isSubmitting && (
                    <span className="material-symbols-outlined">
                      check_circle
                    </span>
                  )}
                </button>
              </div>
              <p className="ready-text">
                You’re ready to start hiring smarter.
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DescriptionVisuals;
