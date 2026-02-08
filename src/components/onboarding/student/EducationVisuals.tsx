"use client"

// Component: EducationVisuals
// Purpose: UI for the Education step in Student Onboarding. Handles degree, major, and college inputs.

import "@/styles/onboarding/student-education.css"
import type { StudentEducationData } from "@/hooks/onboarding/student/useStudentEducation"
import ProgressBar from "@/components/onboarding/shared/ProgressBar"

interface EducationVisualsProps {
  data: StudentEducationData
  onUpdateField: (field: keyof StudentEducationData, value: string) => void
  onContinue: () => void
  canContinue: boolean
  isSubmitting: boolean
  error: string | null
  currentStep: number
  totalSteps: number
}

const EducationVisuals = ({
  data,
  onUpdateField,
  onContinue,
  canContinue,
  isSubmitting,
  error,
  currentStep,
  totalSteps,
}: EducationVisualsProps) => {
  return (
    <div className="edu-root">
      {/* Background Decorations */}
      <div className="bg-decor">
        {/* Soft Blue Gradient Background */}
        <div className="bg-gradient"></div>

        {/* Book Icon - Bottom Left Position */}
        <div className="decor-item decor-2">
          <img src="/icons/book.png" alt="Book" />
        </div>

        {/* Achievement Badge - Top Right Position */}
        <div className="decor-item decor-3">
          <img src="/icons/badge1.png" alt="Achievement" />
        </div>

        {/* Rocket Icon - Bottom Right Position */}
        <div className="decor-item decor-4">
          <img src="/icons/rocket.png" alt="Rocket" />
        </div>

        {/* Graduation Cap - Top Left Position */}
        <div className="decor-item decor-5">
          <img src="/icons/graduation-cap.png" alt="Education" />
        </div>

        {/* Animated Blur Effect 1 */}
        <div className="bg-blur-1"></div>
        {/* Animated Blur Effect 2 */}
        <div className="bg-blur-2"></div>
      </div>

      <header className="edu-header-nav">
        <div className="help-link">Help Center</div>
      </header>

      {/* Main Content Area */}
      <main className="edu-main">
        <div className="edu-card">
          {/* Progress Indicator */}
          <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

          {/* Title Node */}
          <div className="edu-title-group">
            <h1>Tell us about your education 🎓</h1>
            <p>We'll use these details to find the best internships and jobs for you.</p>
          </div>

          {/* Validation Error Display */}
          {error && (
            <div
              className="error-message"
              style={{
                color: "#ef4444",
                backgroundColor: "#fee2e2",
                padding: "1rem",
                borderRadius: "1rem",
                marginBottom: "1.5rem",
                fontSize: "0.875rem",
                fontWeight: "500",
                textAlign: "center",
              }}
            >
              {error}
            </div>
          )}

          {/* Form Fields Container */}
          <div className="form-group">
            {/* College Name Input */}
            <div className="input-container">
              <label className="label">Where are you studying?</label>
              <div className="relative-input">
                <span className="material-symbols-outlined input-icon">apartment</span>
                <input
                  type="text"
                  className="edu-input"
                  placeholder="Search for your college name..."
                  value={data.collegeName}
                  onChange={(e) => onUpdateField("collegeName", e.target.value)}
                />
              </div>
            </div>

            <div className="form-row">
              {/* Degree Selection Dropdown */}
              <div className="input-container flex-1">
                <label className="label">Degree</label>
                <div className="relative-input">
                  <span className="material-symbols-outlined input-icon">school</span>
                  <select
                    className="edu-select"
                    value={data.degree}
                    onChange={(e) => onUpdateField("degree", e.target.value)}
                  >
                    <option value="" disabled>
                      Select Degree
                    </option>
                    <option value="btech">B.Tech / B.E</option>
                    <option value="bsc">B.Sc</option>
                    <option value="bca">BCA</option>
                    <option value="bcom">B.Com</option>
                    <option value="ba">B.A</option>
                    <option value="mba">MBA</option>
                    <option value="mtech">M.Tech</option>
                    <option value="mca">MCA</option>
                  </select>
                  <span className="material-symbols-outlined select-arrow">expand_more</span>
                </div>
              </div>

              {/* Graduation Year Selection */}
              <div className="input-container w-1-3">
                <label className="label">Graduation Year</label>
                <div className="relative-input">
                  <span className="material-symbols-outlined input-icon">calendar_month</span>
                  <select
                    className="edu-select"
                    value={data.graduationYear}
                    onChange={(e) => onUpdateField("graduationYear", e.target.value)}
                  >
                    <option value="" disabled>
                      Year
                    </option>
                    {Array.from({ length: 6 }, (_, i) => {
                      const year = new Date().getFullYear() + i;
                      return (
                        <option key={year} value={year.toString()}>
                          {year}
                        </option>
                      );
                    }).reverse()}
                  </select>
                  <span className="material-symbols-outlined select-arrow">expand_more</span>
                </div>
              </div>
            </div>

            {/* Specialization Input */}
            <div className="input-container">
              <label className="label">Specialization / Course</label>
              <div className="relative-input">
                <span className="material-symbols-outlined input-icon">auto_stories</span>
                <input
                  type="text"
                  className="edu-input"
                  placeholder="e.g. Computer Science, Mechanical Eng..."
                  value={data.specialization}
                  onChange={(e) => onUpdateField("specialization", e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Footer Action Buttons */}
          <div className="edu-footer">
            <button className="next-btn" disabled={!canContinue || isSubmitting} onClick={onContinue}>
              <span>{isSubmitting ? "Please wait..." : "Next Step"}</span>
              {!isSubmitting && (
                <div className="icon-circle">
                  <span className="material-symbols-outlined">arrow_forward</span>
                </div>
              )}
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}

export default EducationVisuals
