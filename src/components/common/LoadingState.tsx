import React from 'react';

interface LoadingStateProps {
    message?: string;
    size?: 'small' | 'medium' | 'large';
}

/**
 * Reusable loading state component with spinner and optional message.
 */
export const LoadingState: React.FC<LoadingStateProps> = ({
    message = 'Loading...',
    size = 'large'
}) => {
    const sizeClasses = {
        small: 'min-h-[20vh] text-2xl',
        medium: 'min-h-[40vh] text-3xl',
        large: 'min-h-[60vh] text-4xl'
    };

    return (
        <div className={`flex items-center justify-center ${sizeClasses[size]} gap-4`}>
            <span className="material-symbols-outlined spin text-blue-600"
                style={{ fontSize: size === 'small' ? '2rem' : size === 'medium' ? '2.5rem' : '3rem' }}>
                progress_activity
            </span>
            <span className="text-gray-500 font-medium">{message}</span>
        </div>
    );
};
