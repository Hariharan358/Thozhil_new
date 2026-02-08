// Component: CompanyVisuals
// Purpose: UI for Recruiter Company Details step. Handles Company Name, City, and State inputs.
import "@/styles/onboarding/recruiter-company.css";
import ProgressBar from "@/components/onboarding/shared/ProgressBar";
import type { RecruiterCompanyData } from "@/hooks/onboarding/recruiter/useRecruiterCompany";

interface CompanyVisualsProps {
  data: RecruiterCompanyData;
  onUpdateField: (field: keyof RecruiterCompanyData, value: string) => void;
  onContinue: () => void;
  canContinue: boolean;
  isSubmitting: boolean;
  error: string | null;
  currentStep: number;
  totalSteps: number;
}

const CompanyVisuals = ({
  data,
  onUpdateField,
  onContinue,
  canContinue,
  isSubmitting,
  error,
  currentStep,
  totalSteps,
}: CompanyVisualsProps) => {
  return (
    <div className="company-root">
      <main className="company-main">
        {/* Background Decorations */}
        <div className="bg-decor">
          {/* Location Icon - Decorative Element */}
          <div className="decor-item decor-2">
            <div className="decor-blur"></div>
            <div className="decor-content">
              <img src="/icons/location.png" alt="person" />
            </div>
          </div>

          {/* Company Icon - Decorative Element */}
          <div className="decor-item decor-3">
            <div className="decor-blur"></div>
            <div className="decor-content">
              <img src="/icons/company.png" alt="person" />
            </div>
          </div>
        </div>

        <div className="dot-decor dot-1"></div>
        <div className="dot-decor dot-2"></div>

        <div className="company-container">
          {/* Header - Progress Bar */}
          <div className="company-header">
            <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
          </div>

          <div className="company-card">
            {/* Title Section */}
            <div className="card-top">
              <h1>Your company details 🏢</h1>
              <p>
                Tell us a little about where you are hiring. This helps us match
                you with local candidates.
              </p>
            </div>

            {/* Error Message Display */}
            {error && <div className="error-message">{error}</div>}

            {/* Company Form Fields */}
            <div className="company-form">
              {/* Company Name Input */}
              <div className="field-group">
                <label className="field-label">Company Name</label>
                <div className="field-relative">
                  <span className="material-symbols-outlined field-icon">
                    business
                  </span>
                  <input
                    type="text"
                    className="company-input"
                    placeholder="e.g. Acme Corp"
                    value={data.companyName}
                    onChange={(e) =>
                      onUpdateField("companyName", e.target.value)
                    }
                  />
                </div>
              </div>

              <div className="flex-row-fields">
                {/* City Input */}
                <div className="field-group">
                  <label className="field-label">City</label>
                  <div className="field-relative">
                    <span className="material-symbols-outlined field-icon">
                      location_city
                    </span>
                    <input
                      type="text"
                      className="company-input"
                      placeholder="e.g. San Francisco"
                      value={data.city}
                      onChange={(e) => onUpdateField("city", e.target.value)}
                    />
                  </div>
                </div>

                {/* State/Region Input */}
                <div className="field-group">
                  <label className="field-label">State / Region</label>
                  <div className="field-relative">
                    <span className="material-symbols-outlined field-icon">
                      map
                    </span>
                    <input
                      type="text"
                      className="company-input"
                      placeholder="e.g. California"
                      value={data.state}
                      onChange={(e) => onUpdateField("state", e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Map Preview Area */}
              <div className="map-preview">
                <div className="map-bg"></div>
                <div className="map-overlay">
                  <p className="map-info">
                    <span className="material-symbols-outlined">info</span>
                    Map preview will update based on your input
                  </p>
                </div>
              </div>
            </div>

            {/* Footer Navigation Buttons */}
            <div className="company-footer">
              <button
                className="company-next-btn"
                style={{ margin: "auto", display: "flex", justifyContent: "center" }}
                onClick={onContinue}
                disabled={!canContinue || isSubmitting}
              >
                {isSubmitting ? "Saving..." : "Next Step"}
                {!isSubmitting && (
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                )}
              </button>
            </div>
          </div>

          <div className="why-help">
            <a className="why-link">Why do we need this info?</a>
          </div>
        </div>
      </main>
    </div>
  );
};

export default CompanyVisuals;
