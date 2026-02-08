import React from 'react';
import CompanyHeader from './CompanyHeader';
import AboutSection from './AboutSection';
import HiringStats from './HiringStats';
import EngagementsList from './EngagementsList';
import HiringRoles from './HiringRoles';
import Achievements from './Achievements';
import Headquarters from './Headquarters';
import { type RecruiterProfileData } from '@/hooks/profile/recruiter/useRecruiterProfile';

interface RecruiterProfileVisualsProps {
    profileData: RecruiterProfileData;
    isRefreshing: boolean;
    editingSection: string | null;
    handleEditToggle: (section: string | null) => void;
    updateBasicProfile: (updates: any) => Promise<void>;
    addAchievement: (data: any) => Promise<void>;
    deleteAchievement: (id: string) => Promise<void>;
    addEngagement: (data: any) => Promise<void>;
    deleteEngagement: (id: string) => Promise<void>;
}

export const RecruiterProfileVisuals: React.FC<RecruiterProfileVisualsProps> = ({
    profileData,
    isRefreshing,
    editingSection,
    handleEditToggle,
    updateBasicProfile,
    addAchievement,
    deleteAchievement,
    addEngagement,
    deleteEngagement
}) => {
    return (
        <div className="profile-main-content animate-fade-in">
            <CompanyHeader
                data={profileData}
                onEdit={() => handleEditToggle(editingSection === 'header' ? null : 'header')}
                isEditing={editingSection === 'header'}
                isSaving={isRefreshing && editingSection === 'header'}
                onSave={updateBasicProfile}
            />

            <div className="profile-details-grid">
                <div className="details-col-left">
                    <AboutSection
                        about={profileData.about}
                        isEditing={editingSection === 'about'}
                        isSaving={isRefreshing && editingSection === 'about'}
                        onSave={(text) => updateBasicProfile({ companyDescription: text })}
                        onEditTrigger={() => handleEditToggle('about')}
                        onCancel={() => handleEditToggle(null)}
                    />
                    <HiringStats
                        stats={profileData.stats}
                        isEditing={editingSection === 'stats'}
                        isSaving={isRefreshing && editingSection === 'stats'}
                        onSave={(stats) => updateBasicProfile(stats)}
                        onEditTrigger={() => handleEditToggle('stats')}
                        onCancel={() => handleEditToggle(null)}
                    />
                    <EngagementsList
                        engagements={profileData.engagements}
                        isEditing={editingSection === 'engagements'}
                        onAdd={addEngagement}
                        onDelete={deleteEngagement}
                        onEditTrigger={() => handleEditToggle('engagements')}
                        onCancel={() => handleEditToggle(null)}
                    />
                </div>

                <div className="details-col-right">
                    <HiringRoles
                        roles={profileData.hiringRoles}
                        isEditing={editingSection === 'roles'}
                        isSaving={isRefreshing && editingSection === 'roles'}
                        onSave={(roles) => updateBasicProfile({ hiringRoles: roles })}
                        onEditTrigger={() => handleEditToggle('roles')}
                        onCancel={() => handleEditToggle(null)}
                    />
                    <Achievements
                        achievements={profileData.achievements}
                        isEditing={editingSection === 'achievements'}
                        onAdd={addAchievement}
                        onDelete={deleteAchievement}
                        onEditTrigger={() => handleEditToggle('achievements')}
                        onCancel={() => handleEditToggle(null)}
                    />
                    <Headquarters
                        address={profileData.headquarters.address}
                        city={profileData.headquarters.city}
                        state={profileData.headquarters.state}
                        isEditing={editingSection === 'headquarters'}
                        isSaving={isRefreshing && editingSection === 'headquarters'}
                        onEditTrigger={() => handleEditToggle('headquarters')}
                        onCancel={() => handleEditToggle(null)}
                        onSave={(updates) => updateBasicProfile(updates)}
                    />
                </div>
            </div>
        </div>
    );
};
