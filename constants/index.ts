export const posts = [
    {
        id: 1,
        type: 'question',
        title: 'How do I configure SSL certificates for our staging environment?',
        content:
            "I'm trying to set up SSL certificates for our staging server but keep running into issues with the certificate chain. Has anyone dealt with this before?",
        author: {
            name: 'Sarah Chen',
            avatar: '/professional-woman-diverse.png',
            role: 'DevOps Engineer',
        },
        votes: 12,
        answers: 3,
        tags: ['ssl', 'devops', 'staging'],
        timestamp: '2 hours ago',
        hasAcceptedAnswer: false,
        attachments: [
            {
                type: 'image',
                name: 'ssl-error-screenshot.png',
                url: '/ssl-certificate-error.png',
                size: '45 KB',
            },
            {
                type: 'file',
                name: 'nginx-config.conf',
                url: '#',
                size: '2.1 KB',
            },
        ],
    },
    {
        id: 2,
        type: 'question',
        title: 'Best practices for React component testing?',
        content:
            'What are the current best practices for testing React components? Should we focus more on unit tests or integration tests?',
        author: {
            name: 'Mike Rodriguez',
            avatar: '/professional-man.png',
            role: 'Frontend Developer',
        },
        votes: 8,
        answers: 5,
        tags: ['react', 'testing', 'frontend'],
        timestamp: '4 hours ago',
        hasAcceptedAnswer: true,
        attachments: [
            {
                type: 'file',
                name: 'test-examples.js',
                url: '#',
                size: '8.3 KB',
            },
        ],
    },
    {
        id: 3,
        type: 'question',
        title: 'Database migration strategy for production?',
        content:
            "We need to migrate our production database to a new schema. What's the safest approach to minimize downtime?",
        author: {
            name: 'Alex Thompson',
            avatar: '/professional-person.png',
            role: 'Backend Developer',
        },
        votes: 15,
        answers: 2,
        tags: ['database', 'migration', 'production'],
        timestamp: '6 hours ago',
        hasAcceptedAnswer: false,
        attachments: [
            {
                type: 'image',
                name: 'database-schema.png',
                url: '/database-schema.png',
                size: '67 KB',
            },
            {
                type: 'file',
                name: 'migration-plan.pdf',
                url: '#',
                size: '156 KB',
            },
            {
                type: 'file',
                name: 'rollback-script.sql',
                url: '#',
                size: '3.2 KB',
            },
        ],
    },
    {
        id: 4,
        type: 'question',
        title: 'How to handle API rate limiting in our mobile app?',
        content:
            'Our mobile app is hitting API rate limits during peak usage. What strategies can we implement to handle this gracefully?',
        author: {
            name: 'Jessica Park',
            avatar: '/professional-woman-developer.png',
            role: 'Mobile Developer',
        },
        votes: 6,
        answers: 1,
        tags: ['api', 'mobile', 'rate-limiting'],
        timestamp: '8 hours ago',
        hasAcceptedAnswer: false,
        attachments: [],
    },
    {
        id: 5,
        type: 'question',
        title: 'Code review process improvements?',
        content:
            'Our current code review process is taking too long. What tools or practices have worked well for your teams?',
        author: {
            name: 'David Kim',
            avatar: '/professional-man-developer.png',
            role: 'Team Lead',
        },
        votes: 11,
        answers: 7,
        tags: ['code-review', 'process', 'team'],
        timestamp: '1 day ago',
        hasAcceptedAnswer: true,
        attachments: [
            {
                type: 'image',
                name: 'review-workflow.png',
                url: '/code-review-workflow.png',
                size: '89 KB',
            },
        ],
    },
];
