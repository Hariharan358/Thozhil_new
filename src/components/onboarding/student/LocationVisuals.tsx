// Component: LocationVisuals
// Purpose: UI for the Location step in Student Onboarding. Handles City and State selection.
import "@/styles/onboarding/student-location.css";
import ProgressBar from "@/components/onboarding/shared/ProgressBar";
import type { StudentLocationData as LocationData } from "@/hooks/onboarding/student/useStudentLocation";

interface LocationVisualsProps {
  data: LocationData;
  onUpdateField: (field: keyof LocationData, value: string) => void;
  onContinue: () => void;
  canContinue: boolean;
  isSubmitting: boolean;
  error: string | null;
  currentStep: number;
  totalSteps: number;
}

const LocationVisuals = ({
  data,
  onUpdateField,
  onContinue,
  canContinue,
  isSubmitting,
  error,
  currentStep,
  totalSteps,
}: LocationVisualsProps) => {
  return (
    <div className="loc-root">
      {/* Background Decorations */}
      {/* Background Decorations */}
      <div className="bg-decor">
        {/* Location Pin Icon - Decorative Element 2 */}
        <div className="decor-item decor-2">
          <span className="material-symbols-outlined">location_on</span>
        </div>
        {/* School Icon - Decorative Element 3 */}
        <div className="decor-item decor-3">
          <span className="material-symbols-outlined">school</span>
        </div>
        {/* Description Icon - Decorative Element 4 */}
        <div className="decor-item decor-4">
          <span className="material-symbols-outlined">description</span>
        </div>
        {/* Psychology Icon - Decorative Element 5 */}
        <div className="decor-item decor-5">
          <span className="material-symbols-outlined">psychology</span>
        </div>
        {/* Label Icon - Decorative Element 6 */}
        <div className="decor-item decor-6">
          <span className="material-symbols-outlined">label</span>
        </div>
        {/* Work Icon - Decorative Element 7 */}
        <div className="decor-item decor-7">
          <span className="material-symbols-outlined">work</span>
        </div>
        {/* Animated Blur Effect 1 */}
        <div className="bg-blur-1"></div>
        {/* Animated Blur Effect 2 */}
        <div className="bg-blur-2"></div>
      </div>

      <div className="loc-card">
        {/* Header - Progress Bar */}
        <div className="loc-header">
          <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
        </div>

        {/* Main Content Container */}
        <div className="loc-padding-large">
          <div className="loc-content">
            {/* Title Section */}
            <div className="title-group">
              <h1>Where are you located? 📍</h1>
              <p>We use this to match you with student-friendly jobs nearby.</p>
            </div>

            {/* Error Message Display */}
            {error && (
              <div
                className="error-message"
                style={{
                  color: "#ef4444",
                  backgroundColor: "#fee2e2",
                  padding: "1rem",
                  borderRadius: "1rem",
                  fontSize: "0.875rem",
                  fontWeight: "500",
                  textAlign: "center",
                }}
              >
                {error}
              </div>
            )}

            {/* Location Form Fields */}
            <div className="form-container">
              {/* City Input Field */}
              <div className="field-group">
                <span className="field-label">City</span>
                <div className="input-wrapper">
                  <span className="material-symbols-outlined input-icon">
                    apartment
                  </span>
                  <input
                    type="text"
                    className="loc-input"
                    placeholder="e.g. Chennai"
                    value={data.city}
                    onChange={(e) => onUpdateField("city", e.target.value)}
                  />
                </div>
              </div>

              {/* State Selection Dropdown */}
              <div className="field-group">
                <span className="field-label">State</span>
                <div className="input-wrapper">
                  <span className="material-symbols-outlined input-icon">
                    map
                  </span>
                  <select
                    className="loc-select"
                    value={data.state}
                    onChange={(e) => onUpdateField("state", e.target.value)}
                  >
                    <option value="" disabled>
                      Select State
                    </option>
                    <option value="TN">Tamil Nadu</option>
                    <option value="KA">Karnataka</option>
                    <option value="KL">Kerala</option>
                    <option value="MH">Maharashtra</option>
                    <option value="DL">Delhi</option>
                    <option value="KA">Karnataka</option>
                    <option value="TS">Telangana</option>
                    <option value="AP">Andhra Pradesh</option>
                  </select>
                  <span className="material-symbols-outlined select-arrow">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Live Location Preview */}
              <div className="preview-box">
                <span className="material-symbols-outlined">public</span>
                <span>
                  {data.city && data.state
                    ? `${data.city}, ${data.state}`
                    : "Location preview will appear here"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation Buttons */}
        <div className="loc-footer">
          <div className="action-row">
            <button
              className="next-btn"
              disabled={!canContinue || isSubmitting}
              onClick={onContinue}
            >
              <span>{isSubmitting ? "Please wait..." : "Done"}</span>
              {!isSubmitting && (
                <span className="material-symbols-outlined">arrow_forward</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationVisuals;
