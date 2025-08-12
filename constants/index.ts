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

// Sample question data - in a real app, this would come from a database
export const questionData = {
    id: 1,
    type: 'question',
    title: 'How do I configure SSL certificates for our staging environment?',
    content:
        "I'm trying to set up SSL certificates for our staging server but keep running into issues with the certificate chain. Has anyone dealt with this before?\n\nI've tried following the documentation but I'm getting errors when trying to verify the certificate. The error message suggests there's an issue with the intermediate certificate, but I'm not sure how to resolve it.\n\nHere's what I've tried so far:\n1. Generated a new CSR\n2. Downloaded the certificate from our CA\n3. Configured nginx with the certificate\n4. Restarted the service\n\nBut I'm still getting SSL verification errors. Any help would be appreciated!",
    author: {
        name: 'Sarah Chen',
        avatar: '/professional-woman-diverse.png',
        role: 'DevOps Engineer',
    },
    votes: 12,
    answers: 3,
    tags: ['ssl', 'devops', 'staging'],
    timestamp: '2 hours ago',
    hasAcceptedAnswer: true,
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
};

export const answers = [
    {
        id: 1,
        content:
            "I had the same issue last month! The problem is usually with the certificate chain order. Make sure you're concatenating the certificates in the right order: your domain certificate first, then the intermediate certificate(s), then the root certificate.\n\nHere's the correct order for nginx:\n1. Your domain certificate\n2. Intermediate certificate\n3. Root certificate (optional)\n\nAlso, make sure there are no extra spaces or line breaks between certificates.",
        author: {
            name: 'Mike Rodriguez',
            avatar: '/professional-man.png',
            role: 'Senior DevOps Engineer',
        },
        votes: 8,
        timestamp: '1 hour ago',
        isAccepted: true,
        attachments: [
            {
                type: 'file',
                name: 'certificate-chain-example.pem',
                url: '#',
                size: '4.2 KB',
            },
        ],
    },
    {
        id: 2,
        content:
            'Another thing to check is the certificate format. Sometimes the CA provides certificates in different formats (PEM, DER, etc.). Nginx expects PEM format.\n\nYou can verify your certificate chain using:\n```\nopenssl verify -CAfile ca-bundle.crt your-domain.crt\n```\n\nThis will tell you if there are any issues with the chain.',
        author: {
            name: 'Alex Thompson',
            avatar: '/professional-person.png',
            role: 'Backend Developer',
        },
        votes: 5,
        timestamp: '45 minutes ago',
        isAccepted: false,
        attachments: [],
    },
    {
        id: 3,
        content:
            "I recommend using SSL Labs' SSL Test (https://www.ssllabs.com/ssltest/) to diagnose the exact issue. It will show you exactly what's wrong with your certificate chain and provide specific recommendations.\n\nAlso, double-check that your nginx configuration is pointing to the correct certificate files and that the file permissions are correct (usually 644 for certificates and 600 for private keys).",
        author: {
            name: 'Jessica Park',
            avatar: '/professional-woman-developer.png',
            role: 'Security Engineer',
        },
        votes: 3,
        timestamp: '30 minutes ago',
        isAccepted: false,
        attachments: [],
    },
];
