import { api } from "./base.api";
import axios from "axios";

interface PresignedUrlResponse {
    uploadUrl: string;
    key: string;
}

export const uploadApi = {
    /**
     * Get a presigned URL for uploading a file
     */
    getPresignedUrl: (fileName: string, fileType: string) =>
        api.get<{ success: boolean; data: PresignedUrlResponse } & PresignedUrlResponse>(
            `/upload/presigned-url`,
            { params: { fileName, fileType } }
        ),

    /**
     * Upload the file binary to the presigned URL
     */
    uploadFile: (url: string, file: File) =>
        axios.put(url, file, {
            headers: {
                "Content-Type": file.type,
            },
        }),

    /**
     * Get the full URL for viewing/downloading a file
     */
    getFileUrl: (key: string) => {
        if (!key) return '';

        // FIX: Handle legacy data with hardcoded localhost URLs
        // If we are in production (or just configured differently), we replace localhost with the real API URL
        const baseUrl = import.meta.env.VITE_API_URL || '';

        if (key.includes('localhost:5000')) {
            return key.replace('http://localhost:5000', baseUrl).replace('https://localhost:5000', baseUrl);
        }

        if (key.startsWith('http')) return key;

        // Use the standardized VITE_API_URL
        // baseUrl is already defined above

        // baseUrl already includes /api, so we just append the upload path
        // but let's be safe and check
        const cleanBase = baseUrl.endsWith('/api') ? baseUrl : `${baseUrl}/api`;

        return `${cleanBase}/upload/local/${encodeURIComponent(key)}`;
    }
};
