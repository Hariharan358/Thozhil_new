// Component: SkillsVisuals
// Purpose: UI for the Skills step in Student Onboarding. Handles skill search, selection, and categorization.
import "@/styles/onboarding/student-skills.css";
import ProgressBar from "@/components/onboarding/shared/ProgressBar";
import type { SkillCategory } from "@/hooks/onboarding/student/useSkillsForm";

interface SkillsVisualsProps {
    selectedSkills: string[];
    searchQuery: string;
    onSearchChange: (query: string) => void;
    onToggleSkill: (skill: string) => void;
    onContinue: () => void;
    canContinue: boolean;
    isSubmitting: boolean;
    error: string | null;
    currentStep: number;
    totalSteps: number;
    categories: SkillCategory[];
}

const SkillsVisuals = ({
    selectedSkills,
    searchQuery,
    onSearchChange,
    onToggleSkill,
    onContinue,
    canContinue,
    isSubmitting,
    error,
    currentStep,
    totalSteps,
    categories
}: SkillsVisualsProps) => {
    // Basic search filtering
    const filteredCategories = categories.map(cat => ({
        ...cat,
        skills: cat.skills.filter(skill =>
            skill.toLowerCase().includes(searchQuery.toLowerCase())
        )
    })).filter(cat => cat.skills.length > 0);

    return (
        <div className="skills-root">
            {/* Background Decorations */}
            <div className="bg-decor">
                {/* Animated Blur Effect 1 */}
                <div className="bg-blur-1"></div>
                {/* Animated Blur Effect 2 */}
                <div className="bg-blur-2"></div>
                {/* Work Icon - Decorative Element 2 */}
                <div className="decor-item decor-2"><span className="material-symbols-outlined">work</span></div>
                {/* Psychology Icon - Decorative Element 3 */}
                <div className="decor-item decor-3"><span className="material-symbols-outlined">psychology</span></div>
                {/* Description Icon - Decorative Element 4 */}
                <div className="decor-item decor-4"><span className="material-symbols-outlined">description</span></div>
                {/* School Icon - Decorative Element 5 */}
                <div className="decor-item decor-5"><span className="material-symbols-outlined">school</span></div>
                {/* Location Icon - Decorative Element 6 */}
                <div className="decor-item decor-6"><span className="material-symbols-outlined">location_on</span></div>
                {/* Label Icon - Decorative Element 7 */}
                <div className="decor-item decor-7"><span className="material-symbols-outlined">label</span></div>
            </div>

            <div className="skills-container">
                <main className="skills-card">
                    {/* Header - Progress Bar */}
                    <div className="skills-header">
                        <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />
                    </div>

                    {/* Scrollable Content Area */}
                    <div className="skills-scroll-area">
                        <div className="max-content">
                            {/* Title Section */}
                            <div className="skills-title-group">
                                <h1>What skills are you building? <span className="inline-block">🚀</span></h1>
                                <p>Select at least 3 skills to help us personalize your learning feed and job recommendations.</p>
                            </div>

                            {/* Validation Error Display */}
                            {error && (
                                <div className="error-message" style={{
                                    color: '#ef4444',
                                    backgroundColor: '#fee2e2',
                                    padding: '0.75rem 1.5rem',
                                    borderRadius: '9999px',
                                    marginBottom: '1.5rem',
                                    fontSize: '0.875rem',
                                    fontWeight: '600',
                                    textAlign: 'center'
                                }}>
                                    {error}
                                </div>
                            )}

                            {/* Search Input Section */}
                            <div className="search-wrapper">
                                <span className="material-symbols-outlined search-icon">search</span>
                                <input
                                    type="text"
                                    className="skills-search-input"
                                    placeholder="Search for a skill (e.g., Python, Graphic Design)..."
                                    value={searchQuery}
                                    onChange={(e) => onSearchChange(e.target.value)}
                                />
                                {searchQuery && (
                                    <button className="search-btn" onClick={() => onSearchChange("")}>
                                        <span className="material-symbols-outlined">close</span>
                                    </button>
                                )}
                            </div>

                            {/* Skill Categories and Grid */}
                            <div className="categories-container">
                                {filteredCategories.length > 0 ? (
                                    filteredCategories.map(category => (
                                        <div key={category.id}>
                                            <h3 className="category-title">
                                                <span className="material-symbols-outlined" style={{ color: category.color }}>{category.icon}</span>
                                                {category.label}
                                            </h3>
                                            <div className="skills-grid">
                                                {category.skills.map(skill => {
                                                    const isSelected = selectedSkills.includes(skill);
                                                    return (
                                                        <button
                                                            key={skill}
                                                            className={`skill-chip ${isSelected ? 'selected' : 'unselected'}`}
                                                            onClick={() => onToggleSkill(skill)}
                                                        >
                                                            {skill}
                                                            <span className={`material-symbols-outlined chip-icon ${isSelected ? '' : 'add'}`}>
                                                                {isSelected ? 'check' : 'add'}
                                                            </span>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-center py-8">
                                        <p className="text-text-sub">No skills found matching "{searchQuery}"</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Footer Navigation Buttons */}
                    <div className="skills-footer">
                        <div className="footer-content" style={{ justifyContent: 'flex-end', width: '100%' }}>
                            <button
                                className="continue-button"
                                disabled={!canContinue || isSubmitting}
                                onClick={onContinue}
                            >
                                <span>{isSubmitting ? "Saving..." : "Continue"}</span>
                                {!isSubmitting && <span className="material-symbols-outlined">arrow_forward</span>}
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default SkillsVisuals;
