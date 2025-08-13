export type PostType = 'question' | 'discussion' | 'announcement';
export type UserRole = 'user' | 'admin';

export interface Attachment {
    type: string;
    name: string;
    url: string;
    size: string;
    _id: string;
    createdAt: string;
    updatedAt: string;
}

export interface Author {
    name: string;
    avatar: string;
    role: UserRole;
    clerkId: string;
}

export interface Post {
    id: string;
    type: PostType;
    title: string;
    content: string;
    author: Author;
    votes: number;
    answers: number;
    tags: string[];
    timestamp: string;
    hasAcceptedAnswer: boolean;
    attachments: Attachment[];
    createdAt: string;
    updatedAt: string;
}
