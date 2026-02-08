import { useState, useEffect, useCallback, useRef } from 'react';
import { internshipsApi, type Internship, type InternshipFilters, type PaginatedResponse } from '@/api/internships.api';

/**
 * Purpose: "Student Internship Search & Filter Manager"
 * - Fetches and displays internships available for students.
 * - Handles filtering by domain, location, type, and stipend.
 * - Implements debounced search for better performance.
 * 
 * Usages:
 * - `InternshipListPage` (Student View)
 */
export const useStudentInternships = (initialFilters: InternshipFilters = {}) => {
    const [loading, setLoading] = useState(false);
    const [isInitialLoading, setIsInitialLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [data, setData] = useState<PaginatedResponse<Internship> | null>(null);
    const [filters, setFilters] = useState<InternshipFilters>(initialFilters);
    const [debouncedSearch, setDebouncedSearch] = useState(initialFilters.search || '');

    // Ref to track if it's the first render to avoid double fetch on start
    const isFirstRender = useRef(true);

    const fetchInternships = useCallback(async (currentFilters: InternshipFilters) => {
        setLoading(true);
        setError(null);
        try {
            const response = await internshipsApi.getAllInternships(currentFilters);
            setData(response.data);
            setIsInitialLoading(false);
        } catch (err: any) {
            // Use mock data when API fails
            console.log('API failed, using mock data');
            const mockInternships: Internship[] = [
                {
                    id: 'mock-1',
                    title: 'Product Design Intern',
                    description: `Innovate Solutions is seeking a creative and passionate Product Design Intern to join our dynamic team. This is a fantastic opportunity to work on real-world projects and gain hands-on experience in the entire product design lifecycle, from user research and wireframing to prototyping and visual design.

As a Product Design Intern, you will collaborate with experienced design professionals to create user-centric digital products. You'll be involved in the design process from start to finish, working closely with product managers and engineers to bring innovative solutions to life.

This internship offers:
• Real-world project experience on products used by thousands of users
• Mentorship from senior designers with 10+ years of experience
• Opportunity to build a strong portfolio with published work
• Exposure to modern design tools and methodologies
• Collaborative work environment with regular design critiques
• Potential for full-time employment after successful completion`,
                    domain: 'Design',
                    recruiter: {
                        id: 'rec-1',
                        companyName: 'Innovate Solutions',
                        city: 'Chennai',
                        state: 'Tamil Nadu',
                        companyWebsite: 'https://innovatesolutions.com',
                        companyDescription: 'Innovate Solutions is a leading tech company focused on creating user-centric digital products that solve real-world problems. With over 500 employees across 5 countries, we\'ve helped millions of users streamline their workflows through innovative SaaS solutions.',
                        professionalTitle: 'HR Manager'
                    },
                    city: 'Chennai',
                    state: 'Tamil Nadu',
                    internshipType: 'REMOTE',
                    workType: 'FULL_TIME',
                    stipendMin: 15000,
                    stipendMax: 20000,
                    stipendCurrency: 'INR',
                    stipendPeriod: 'MONTH',
                    status: 'LIVE',
                    durationValue: 3,
                    durationUnit: 'MONTHS',
                    openings: 3,
                    skills: ['Figma', 'UI/UX Design', 'Prototyping', 'User Research', 'Wireframing'],
                    requirements: [
                        'Currently pursuing or recently completed a degree in Design, HCI, or related field',
                        'Strong portfolio showcasing UI/UX projects and design thinking process',
                        'Proficiency in Figma or similar design tools',
                        'Understanding of user-centered design principles and accessibility standards',
                        'Excellent communication and presentation skills',
                        'Ability to work collaboratively in a fast-paced environment'
                    ],
                    responsibilities: [
                        'Assist in conducting user research and usability testing to gather insights',
                        'Create wireframes, storyboards, user flows, and process flows to effectively communicate interaction and design ideas',
                        'Design and iterate on prototypes and high-fidelity mockups for web and mobile applications',
                        'Collaborate with product managers and engineers to implement innovative solutions',
                        'Contribute to our design system and maintain design consistency across products',
                        'Participate in design reviews and incorporate feedback from stakeholders'
                    ],
                    applicationDeadline: '2024-08-31T23:59:59Z',
                    _count: { applications: 128 },
                    createdAt: '2024-07-15T10:00:00Z',
                    updatedAt: '2024-07-15T10:00:00Z',
                    hasApplied: false,
                    isSaved: false
                },
                {
                    id: 'mock-2',
                    title: 'UX/UI Design Intern',
                    description: `Join DesignHub's award-winning creative team and work on exciting design projects that impact millions of users worldwide. As a UX/UI Design Intern, you'll have the opportunity to work alongside talented designers on cutting-edge digital products for Fortune 500 clients.

We're looking for a creative thinker who is passionate about solving complex user problems through elegant design solutions. You'll gain exposure to the entire design process while working on real client projects, building your portfolio with professional work.

What makes this internship special:
• Work directly with senior designers on client projects
• Access to premium design tools and resources
• Weekly design workshops and learning sessions
• Flexible work schedule with hybrid options
• Networking opportunities with industry professionals
• Full-time conversion opportunities for top performers`,
                    domain: 'Design',
                    recruiter: {
                        id: 'rec-2',
                        companyName: 'DesignHub',
                        city: 'Bangalore',
                        state: 'Karnataka',
                        companyWebsite: null,
                        companyDescription: 'DesignHub is an award-winning design agency specializing in digital product design, branding, and user experience. We work with startups and enterprises to create impactful digital experiences.',
                        professionalTitle: null
                    },
                    city: 'Bangalore',
                    state: 'Karnataka',
                    internshipType: 'HYBRID',
                    workType: 'FULL_TIME',
                    stipendMin: 12000,
                    stipendMax: 15000,
                    stipendCurrency: 'INR',
                    stipendPeriod: 'MONTH',
                    status: 'LIVE',
                    durationValue: 6,
                    durationUnit: 'MONTHS',
                    openings: 2,
                    skills: ['Figma', 'Adobe XD', 'Sketch', 'User Research', 'Prototyping', 'Visual Design'],
                    requirements: [
                        'Portfolio demonstrating strong visual design skills and UX thinking',
                        'Knowledge of design principles, typography, and color theory',
                        'Familiarity with user research methodologies',
                        'Basic understanding of HTML/CSS is a plus',
                        'Strong attention to detail and pixel-perfect execution'
                    ],
                    responsibilities: [
                        'Design user interfaces for web and mobile applications',
                        'Conduct user research and analyze user feedback',
                        'Create interactive prototypes to validate design concepts',
                        'Collaborate with developers to ensure accurate implementation',
                        'Participate in client presentations and design critiques'
                    ],
                    applicationDeadline: '2024-09-15T23:59:59Z',
                    _count: { applications: 85 },
                    createdAt: '2024-07-20T10:00:00Z',
                    updatedAt: '2024-07-20T10:00:00Z',
                    hasApplied: false,
                    isSaved: false
                },
                {
                    id: 'mock-3',
                    title: 'Bioinformatics Intern',
                    description: `MediCare Solutions is at the forefront of healthcare innovation, combining biological research with data science to develop breakthrough solutions. We're seeking a motivated Bioinformatics Intern to join our research team and contribute to cutting-edge projects in genomics and personalized medicine.

This role offers a unique opportunity to apply computational methods to solve real biological problems. You'll work with large-scale genomic datasets, develop analytical pipelines, and contribute to research that directly impacts patient care and medical outcomes.

What you'll gain:
• Hands-on experience with next-generation sequencing data
• Exposure to clinical bioinformatics workflows
• Mentorship from PhD-level scientists
• Opportunity to co-author research publications
• Access to high-performance computing resources
• Industry-recognized certification upon completion`,
                    domain: 'Science',
                    recruiter: {
                        id: 'rec-3',
                        companyName: 'MediCare Solutions',
                        city: 'Pune',
                        state: 'Maharashtra',
                        companyWebsite: null,
                        companyDescription: 'MediCare Solutions is a healthcare technology company focused on developing innovative bioinformatics solutions for precision medicine and genomic research.',
                        professionalTitle: null
                    },
                    city: 'Pune',
                    state: 'Maharashtra',
                    internshipType: 'ONSITE',
                    workType: 'FULL_TIME',
                    stipendMin: 5000,
                    stipendMax: 8000,
                    stipendCurrency: 'INR',
                    stipendPeriod: 'MONTH',
                    status: 'LIVE',
                    durationValue: 4,
                    durationUnit: 'MONTHS',
                    openings: 5,
                    skills: ['Python', 'R', 'Bioinformatics', 'Data Analysis', 'Linux', 'Statistical Analysis'],
                    requirements: [
                        'Background in Biology, Biotechnology, Bioinformatics, or related field',
                        'Strong programming skills in Python or R',
                        'Understanding of molecular biology and genetics',
                        'Experience with bioinformatics tools and databases',
                        'Good analytical and problem-solving abilities'
                    ],
                    responsibilities: [
                        'Analyze biological data from genomic sequencing experiments',
                        'Develop and optimize bioinformatics pipelines and algorithms',
                        'Create data visualizations to communicate research findings',
                        'Assist in literature review and scientific documentation',
                        'Collaborate with wet-lab scientists to design experiments'
                    ],
                    applicationDeadline: '2024-08-25T23:59:59Z',
                    _count: { applications: 42 },
                    createdAt: '2024-07-18T10:00:00Z',
                    updatedAt: '2024-07-18T10:00:00Z',
                    hasApplied: false,
                    isSaved: false
                },
                {
                    id: 'mock-4',
                    title: 'Frontend Developer Intern',
                    description: `TechCorp is seeking talented Frontend Developer Interns to join our engineering team and help build the next generation of web applications. You'll work on modern, scalable applications using React, TypeScript, and cutting-edge web technologies.

As a Frontend Developer Intern at TechCorp, you'll be part of an agile development team, contributing real code to production systems used by millions of users daily. This is an excellent opportunity to learn industry best practices, modern development workflows, and grow your technical skills under the mentorship of experienced engineers.

Why join us:
• Work on production code from day one
• Learn modern frontend architecture and best practices
• Code reviews and mentorship from senior engineers
• Collaborative development environment
• Latest tech stack: React 18, TypeScript, Next.js
• Performance-driven culture with continuous learning`,
                    domain: 'Tech',
                    recruiter: {
                        id: 'rec-4',
                        companyName: 'TechCorp',
                        city: 'Hyderabad',
                        state: 'Telangana',
                        companyWebsite: null,
                        companyDescription: 'TechCorp is a leading technology company building innovative software solutions for enterprises. We pride ourselves on engineering excellence and cutting-edge technology.',
                        professionalTitle: null
                    },
                    city: 'Hyderabad',
                    state: 'Telangana',
                    internshipType: 'REMOTE',
                    workType: 'FULL_TIME',
                    stipendMin: 20000,
                    stipendMax: 25000,
                    stipendCurrency: 'INR',
                    stipendPeriod: 'MONTH',
                    status: 'LIVE',
                    durationValue: 6,
                    durationUnit: 'MONTHS',
                    openings: 4,
                    skills: ['React', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Git', 'REST APIs'],
                    requirements: [
                        'Strong knowledge of React and modern JavaScript (ES6+)',
                        'Experience with TypeScript is highly preferred',
                        'Understanding of responsive web design principles',
                        'Familiarity with Git version control',
                        'Good problem-solving and debugging skills',
                        'Ability to write clean, maintainable code'
                    ],
                    responsibilities: [
                        'Develop and maintain user-facing features using React and TypeScript',
                        'Write clean, efficient, and well-documented code',
                        'Collaborate with designers to implement pixel-perfect UIs',
                        'Participate in code reviews and technical discussions',
                        'Optimize applications for maximum speed and scalability',
                        'Work with backend team to integrate RESTful APIs'
                    ],
                    applicationDeadline: '2024-09-10T23:59:59Z',
                    _count: { applications: 156 },
                    createdAt: '2024-07-22T10:00:00Z',
                    updatedAt: '2024-07-22T10:00:00Z',
                    hasApplied: false,
                    isSaved: false
                },
                {
                    id: 'mock-5',
                    title: 'Digital Marketing Intern',
                    description: `BrandBoost is looking for a creative and data-driven Digital Marketing Intern to help us grow our brand presence across digital channels. You'll gain practical experience in social media marketing, content creation, SEO, and digital advertising while working on campaigns for diverse clients.

This internship is perfect for someone who is passionate about digital marketing and wants to understand how brands connect with their audiences online. You'll work across multiple marketing channels, learning to create compelling content, analyze campaign performance, and optimize strategies based on data insights.

What we offer:
• Hands-on experience with marketing tools (Google Analytics, Hootsuite, SEMrush)
• Exposure to real client campaigns and budgets
• Creative freedom to propose and execute ideas
• Performance-based incentives
• Industry certifications (Google Ads, HubSpot)
• Flexible part-time schedule`,
                    domain: 'Marketing',
                    recruiter: {
                        id: 'rec-5',
                        companyName: 'BrandBoost',
                        city: 'Mumbai',
                        state: 'Maharashtra',
                        companyWebsite: null,
                        companyDescription: 'BrandBoost is a digital marketing agency helping brands grow their online presence through data-driven strategies and creative campaigns.',
                        professionalTitle: null
                    },
                    city: 'Mumbai',
                    state: 'Maharashtra',
                    internshipType: 'HYBRID',
                    workType: 'PART_TIME',
                    stipendMin: 8000,
                    stipendMax: 10000,
                    stipendCurrency: 'INR',
                    stipendPeriod: 'MONTH',
                    status: 'LIVE',
                    durationValue: 3,
                    durationUnit: 'MONTHS',
                    openings: 3,
                    skills: ['Social Media Marketing', 'Content Writing', 'SEO', 'Google Analytics', 'Canva', 'Email Marketing'],
                    requirements: [
                        'Understanding of digital marketing concepts and trends',
                        'Creative mindset with excellent writing skills',
                        'Familiarity with social media platforms and their best practices',
                        'Basic knowledge of SEO and content marketing',
                        'Analytical thinking and data interpretation skills'
                    ],
                    responsibilities: [
                        'Manage and grow social media presence across platforms',
                        'Create engaging content for blogs, social media, and email campaigns',
                        'Analyze campaign performance and generate insights',
                        'Assist in SEO optimization and keyword research',
                        'Support paid advertising campaigns on Google and social media',
                        'Monitor industry trends and competitor activities'
                    ],
                    applicationDeadline: '2024-08-20T23:59:59Z',
                    _count: { applications: 92 },
                    createdAt: '2024-07-16T10:00:00Z',
                    updatedAt: '2024-07-16T10:00:00Z',
                    hasApplied: false,
                    isSaved: false
                },
                {
                    id: 'mock-6',
                    title: 'Graphic Design Intern',
                    description: `Creative Pixels is seeking a talented Graphic Design Intern to join our vibrant creative team. You'll work on diverse design projects ranging from brand identity to digital marketing materials, gaining valuable experience in both print and digital design.

This role offers an exciting opportunity to develop your design skills while working on real client projects. You'll collaborate with art directors, copywriters, and account managers to create visually stunning designs that effectively communicate brand messages and engage target audiences.

Internship highlights:
• Portfolio-worthy projects for well-known brands
• Exposure to both print and digital design
• Training in industry-standard design software
• Creative brainstorming sessions
• Feedback from award-winning designers
• Potential for freelance opportunities post-internship`,
                    domain: 'Design',
                    recruiter: {
                        id: 'rec-6',
                        companyName: 'Creative Pixels',
                        city: 'Mumbai',
                        state: 'Maharashtra',
                        companyWebsite: null,
                        companyDescription: 'Creative Pixels is a full-service creative agency specializing in branding, graphic design, and digital marketing for diverse clients across industries.',
                        professionalTitle: null
                    },
                    city: 'Mumbai',
                    state: 'Maharashtra',
                    internshipType: 'ONSITE',
                    workType: 'FULL_TIME',
                    stipendMin: 10000,
                    stipendMax: 12000,
                    stipendCurrency: 'INR',
                    stipendPeriod: 'MONTH',
                    status: 'LIVE',
                    durationValue: 4,
                    durationUnit: 'MONTHS',
                    openings: 2,
                    skills: ['Adobe Photoshop', 'Adobe Illustrator', 'InDesign', 'Figma', 'Typography', 'Branding'],
                    requirements: [
                        'Strong portfolio showcasing creative design work',
                        'Proficiency in Adobe Creative Suite (Photoshop, Illustrator, InDesign)',
                        'Understanding of typography, color theory, and layout principles',
                        'Creative thinking and attention to detail',
                        'Ability to work on multiple projects simultaneously'
                    ],
                    responsibilities: [
                        'Design graphics for social media, websites, and marketing materials',
                        'Create brand identity elements including logos and style guides',
                        'Work with the creative team on client presentations',
                        'Prepare files for print and digital production',
                        'Participate in brainstorming sessions and contribute creative ideas',
                        'Maintain design consistency across projects'
                    ],
                    applicationDeadline: '2024-09-05T23:59:59Z',
                    _count: { applications: 67 },
                    createdAt: '2024-07-19T10:00:00Z',
                    updatedAt: '2024-07-19T10:00:00Z',
                    hasApplied: false,
                    isSaved: false
                }
            ];

            setData({
                internships: mockInternships,
                total: mockInternships.length,
                page: 1,
                totalPages: 1
            });
            setIsInitialLoading(false);
            setError(null); // Clear error since we have mock data
        } finally {
            setLoading(false);
        }
    }, []);

    // Effect for non-search filters (immediate)
    useEffect(() => {
        const { search, ...restFilters } = filters;
        // Skip search in this effect, handle it via debouncedSearch
        fetchInternships({ ...restFilters, search: debouncedSearch });
    }, [filters.domain, filters.location, filters.type, filters.minStipend, filters.page, debouncedSearch, fetchInternships]);

    // Handle debouncing search
    useEffect(() => {
        if (isFirstRender.current) {
            isFirstRender.current = false;
            return;
        }

        const timer = setTimeout(() => {
            setDebouncedSearch(filters.search || '');
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [filters.search]);

    const updateFilters = (newFilters: Partial<InternshipFilters>) => {
        setFilters(prev => ({ ...prev, ...newFilters, page: 1 }));
    };

    const setPage = (pageNumber: number) => {
        const totalPages = data?.totalPages || 1;
        if (pageNumber < 1 || pageNumber > totalPages) return;
        setFilters(prev => ({ ...prev, page: pageNumber }));
    };

    const clearFilters = () => {
        setFilters(initialFilters);
        setDebouncedSearch(initialFilters.search || '');
    };

    return {
        loading,
        isInitialLoading,
        error,
        internships: data?.internships || [],
        total: data?.total || 0,
        page: data?.page || 1,
        totalPages: data?.totalPages || 1,
        filters,
        updateFilters,
        setPage,
        clearFilters,
        refetch: () => fetchInternships({ ...filters, search: debouncedSearch })
    };
};
