'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    ChevronUp,
    ChevronDown,
    Plus,
    Clock,
    CheckCircle2,
    MessageCircle,
    Filter,
    Paperclip,
    ImageIcon,
    FileText,
    Download,
    Search,
    File,
    FileSpreadsheet,
    X,
} from 'lucide-react';
import Link from 'next/link';
import { useAuth, useClerk } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback, useMemo, memo } from 'react';
import { Post } from '@/types';
import axios from 'axios';
import { formatBytes } from '@/lib/utils';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

// Helper function to check if file type is an image
const isImageType = (type: string) => {
    return ['jpeg', 'jpg', 'png', 'gif', 'webp', 'svg', 'bmp'].includes(type.toLowerCase());
};

// Memoized helper function moved outside component
const getTypeColor = (type: string) => {
    switch (type) {
        case 'question':
            return 'bg-blue-100 text-blue-800';
        case 'discussion':
            return 'bg-green-100 text-green-800';
        case 'announcement':
            return 'bg-purple-100 text-purple-800';
        default:
            return 'bg-gray-100 text-gray-800';
    }
};

// Helper function to get file icon based on file type
const getFileIcon = (type: string) => {
    const fileType = type.toLowerCase();
    switch (fileType) {
        case 'pdf':
            return <File className='h-4 w-4 text-red-600 flex-shrink-0' />;
        case 'doc':
        case 'docx':
            return <FileText className='h-4 w-4 text-blue-600 flex-shrink-0' />;
        case 'xls':
        case 'xlsx':
            return <FileSpreadsheet className='h-4 w-4 text-green-600 flex-shrink-0' />;
        case 'js':
        case 'ts':
        case 'jsx':
        case 'tsx':
        case 'html':
        case 'css':
        case 'sql':
        case 'conf':
            return <FileText className='h-4 w-4 text-purple-600 flex-shrink-0' />;
        default:
            return <File className='h-4 w-4 text-gray-600 flex-shrink-0' />;
    }
};

// Helper function to get file type label
const getFileTypeLabel = (type: string) => {
    const fileType = type.toLowerCase();
    switch (fileType) {
        case 'pdf':
            return 'PDF Document';
        case 'doc':
        case 'docx':
            return 'Word Document';
        case 'xls':
        case 'xlsx':
            return 'Excel Spreadsheet';
        case 'js':
            return 'JavaScript File';
        case 'ts':
            return 'TypeScript File';
        case 'jsx':
            return 'React Component';
        case 'tsx':
            return 'React TypeScript';
        case 'html':
            return 'HTML File';
        case 'css':
            return 'CSS File';
        case 'sql':
            return 'SQL Script';
        case 'conf':
            return 'Configuration File';
        case 'png':
        case 'jpg':
        case 'jpeg':
        case 'gif':
        case 'webp':
        case 'svg':
            return 'Image File';
        default:
            return 'File';
    }
};

// Memoized post card component
const PostCard = memo(
    ({
        post,
        onUpVote,
        onDownVote,
        onProfileClick,
    }: {
        post: Post;
        onUpVote: (id: string) => void;
        onDownVote: (id: string) => void;
        onProfileClick: () => void;
    }) => {
        const handleUpVote = useCallback(() => onUpVote(post.id), [onUpVote, post.id]);
        const handleDownVote = useCallback(() => onDownVote(post.id), [onDownVote, post.id]);

        const typeColor = useMemo(() => getTypeColor(post.type), [post.type]);
        const authorInitials = useMemo(
            () =>
                post.author.name
                    .split(' ')
                    .map((n) => n[0])
                    .join(''),
            [post.author.name]
        );

        const [previewFile, setPreviewFile] = useState<{
            type: string;
            name: string;
            url: string;
            size: string;
        } | null>(null);

        const handleDownloadFile = useCallback((e: React.MouseEvent, attachment: any) => {
            e.stopPropagation();
            // Create download link
            const link = document.createElement('a');
            link.href = attachment.url;
            link.download = attachment.name;
            link.target = '_blank';
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        }, []);

        return (
            <Card className='hover:shadow-md transition-shadow'>
                <CardContent className='p-6'>
                    <div className='flex space-x-4'>
                        {/* Voting Section */}
                        <div className='flex flex-col items-center space-y-1 min-w-[60px]'>
                            <Button onClick={handleUpVote} variant='ghost' size='sm' className='p-1 h-8 w-8'>
                                <ChevronUp className='h-4 w-4' />
                            </Button>
                            <span className='text-lg font-semibold text-gray-700'>{post.votes}</span>
                            <Button onClick={handleDownVote} variant='ghost' size='sm' className='p-1 h-8 w-8'>
                                <ChevronDown className='h-4 w-4' />
                            </Button>
                        </div>

                        {/* Content Section */}
                        <div className='flex-1'>
                            <div className='flex items-start justify-between mb-3'>
                                <div className='flex items-center space-x-3'>
                                    <Badge className={`text-xs ${typeColor}`}>{post.type.toUpperCase()}</Badge>
                                    <Link href={`/question/${post.id}`}>
                                        <h3 className='text-lg font-semibold text-gray-900 hover:text-[var(--primary-color-hover)] cursor-pointer'>
                                            {post.title}
                                        </h3>
                                    </Link>
                                </div>
                                {post.hasAcceptedAnswer && (
                                    <CheckCircle2 className='h-5 w-5 text-green-600 ml-2 flex-shrink-0' />
                                )}
                            </div>

                            <p
                                className='text-gray-600 mb-4 line-clamp-2'
                                dangerouslySetInnerHTML={{ __html: post.content }}
                            />

                            {post.attachments && post.attachments.length > 0 && (
                                <div className='mb-4'>
                                    <div className='flex items-center gap-2 mb-3'>
                                        <Paperclip className='h-4 w-4 text-gray-500' />
                                        <span className='text-sm font-medium text-gray-700'>
                                            {post.attachments.length} attachment{post.attachments.length > 1 ? 's' : ''}
                                        </span>
                                    </div>
                                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
                                        {post.attachments.map((attachment, index) => {
                                            const isImage = isImageType(attachment.type);
                                            const formattedSize = formatBytes(parseInt(attachment.size));

                                            return (
                                                <Card
                                                    key={attachment._id || index}
                                                    className='p-3 bg-gray-50 hover:bg-gray-100 transition-colors border-gray-200 cursor-pointer hover:shadow-md'
                                                    onClick={() =>
                                                        setPreviewFile({
                                                            type: attachment.type,
                                                            name: attachment.name,
                                                            url: attachment.url,
                                                            size: formattedSize,
                                                        })
                                                    }
                                                >
                                                    {isImage ? (
                                                        <div className='space-y-2'>
                                                            <div className='relative'>
                                                                <img
                                                                    src={attachment.url || '/placeholder.svg'}
                                                                    alt={attachment.name}
                                                                    className='w-full h-24 object-cover rounded border'
                                                                />
                                                                <div className='absolute top-1 right-1'>
                                                                    <Badge
                                                                        variant='secondary'
                                                                        className='text-xs bg-black/70 text-white'
                                                                    >
                                                                        {attachment.type.toUpperCase()}
                                                                    </Badge>
                                                                </div>
                                                                <div className='absolute inset-0 bg-black/0 hover:bg-black/10 transition-colors rounded flex items-center justify-center'>
                                                                    <div className='opacity-0 hover:opacity-100 transition-opacity bg-white/90 rounded-full p-1'>
                                                                        <Search className='h-4 w-4 text-gray-700' />
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className='flex items-center justify-between'>
                                                                <div className='flex items-center gap-2 min-w-0'>
                                                                    <ImageIcon className='h-4 w-4 text-blue-600 flex-shrink-0' />
                                                                    <span className='text-sm font-medium text-gray-700 truncate'>
                                                                        {attachment.name}
                                                                    </span>
                                                                </div>
                                                                <Button
                                                                    variant='ghost'
                                                                    size='sm'
                                                                    className='p-1 h-6 w-6 flex-shrink-0'
                                                                    onClick={(e) => handleDownloadFile(e, attachment)}
                                                                >
                                                                    <Download className='h-3 w-3' />
                                                                </Button>
                                                            </div>
                                                            <div className='text-xs text-gray-500'>{formattedSize}</div>
                                                        </div>
                                                    ) : (
                                                        <div className='space-y-2'>
                                                            <div className='flex items-center justify-between'>
                                                                <div className='flex items-center gap-2 min-w-0'>
                                                                    {getFileIcon(attachment.type)}
                                                                    <div className='min-w-0'>
                                                                        <div className='text-sm font-medium text-gray-700 truncate'>
                                                                            {attachment.name}
                                                                        </div>
                                                                        <div className='text-xs text-gray-500'>
                                                                            {getFileTypeLabel(attachment.type)}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <Button
                                                                    variant='ghost'
                                                                    size='sm'
                                                                    className='p-1 h-6 w-6 flex-shrink-0'
                                                                    onClick={(e) => handleDownloadFile(e, attachment)}
                                                                >
                                                                    <Download className='h-3 w-3' />
                                                                </Button>
                                                            </div>
                                                            <div className='text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded'>
                                                                {formattedSize}
                                                            </div>
                                                        </div>
                                                    )}
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Tags */}
                            <div className='flex flex-wrap gap-2 mb-4'>
                                {post.tags.map((tag) => (
                                    <Badge key={tag} variant='secondary' className='text-xs'>
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            {/* Meta Information */}
                            <div className='flex items-center justify-between'>
                                <div className='flex items-center space-x-4 text-sm text-gray-500'>
                                    <div className='flex items-center space-x-1'>
                                        <MessageCircle className='h-4 w-4' />
                                        <span>{post.answers} answers</span>
                                    </div>
                                    <div className='flex items-center space-x-1'>
                                        <Clock className='h-4 w-4' />
                                        <span>{post.timestamp}</span>
                                    </div>
                                </div>

                                {/* Author Info */}
                                <div onClick={onProfileClick} className='flex items-center space-x-2 cursor-pointer'>
                                    <Avatar className='h-8 w-8'>
                                        <AvatarImage
                                            src={post.author.avatar || '/placeholder.svg'}
                                            alt={post.author.name}
                                        />
                                        <AvatarFallback>{authorInitials}</AvatarFallback>
                                    </Avatar>
                                    <div className='text-sm'>
                                        <div className='font-medium text-gray-900'>{post.author.name}</div>
                                        <div className='text-gray-500'>{post.author.role}</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Preview Modal */}
                    <Dialog open={!!previewFile} onOpenChange={() => setPreviewFile(null)}>
                        <DialogContent className='max-w-4xl max-h-[90vh] overflow-hidden'>
                            <DialogHeader>
                                <DialogTitle className='flex items-center justify-between'>
                                    <div className='flex items-center gap-2'>
                                        {previewFile && isImageType(previewFile.type) ? (
                                            <ImageIcon className='h-5 w-5 text-blue-600' />
                                        ) : (
                                            <FileText className='h-5 w-5 text-gray-600' />
                                        )}
                                        <span className='truncate'>{previewFile?.name}</span>
                                    </div>
                                </DialogTitle>
                            </DialogHeader>

                            <div className='mt-4'>
                                {previewFile && isImageType(previewFile.type) ? (
                                    <div className='flex flex-col items-center space-y-4'>
                                        <img
                                            src={previewFile.url || '/placeholder.svg'}
                                            alt={previewFile.name}
                                            className='max-w-full max-h-[60vh] object-contain rounded-lg border'
                                        />
                                        <div className='flex items-center justify-between w-full bg-gray-50 p-3 rounded-lg'>
                                            <div className='text-sm text-gray-600'>
                                                <span className='font-medium'>Size:</span> {previewFile.size}
                                            </div>
                                            <Button
                                                variant='outline'
                                                size='sm'
                                                onClick={() => {
                                                    const link = document.createElement('a');
                                                    link.href = previewFile.url;
                                                    link.download = previewFile.name;
                                                    link.target = '_blank';
                                                    document.body.appendChild(link);
                                                    link.click();
                                                    document.body.removeChild(link);
                                                }}
                                            >
                                                <Download className='h-4 w-4 mr-2' />
                                                Download
                                            </Button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className='flex flex-col items-center space-y-6 py-8'>
                                        <div className='w-24 h-24 bg-gray-100 rounded-lg flex items-center justify-center'>
                                            <FileText className='h-12 w-12 text-gray-400' />
                                        </div>
                                        <div className='text-center space-y-2'>
                                            <h3 className='text-lg font-semibold text-gray-900'>{previewFile?.name}</h3>
                                            <p className='text-gray-600'>File size: {previewFile?.size}</p>
                                            <p className='text-sm text-gray-500'>
                                                This file type cannot be previewed. Click download to view the file.
                                            </p>
                                        </div>
                                        <Button
                                            className='bg-blue-600 hover:bg-blue-700'
                                            onClick={() => {
                                                if (previewFile) {
                                                    const link = document.createElement('a');
                                                    link.href = previewFile.url;
                                                    link.download = previewFile.name;
                                                    link.target = '_blank';
                                                    document.body.appendChild(link);
                                                    link.click();
                                                    document.body.removeChild(link);
                                                }
                                            }}
                                        >
                                            <Download className='h-4 w-4 mr-2' />
                                            Download File
                                        </Button>
                                    </div>
                                )}
                            </div>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        );
    }
);

PostCard.displayName = 'PostCard';

// Create axios instance outside component to avoid recreation
const axiosInstance = axios.create({
    baseURL: 'http://localhost:3001',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default function QAFeedPage() {
    const { isSignedIn, getToken } = useAuth();
    const router = useRouter();
    const { openSignIn } = useClerk();
    const [posts, setPosts] = useState<Post[]>([]);

    const fetchPosts = useCallback(async () => {
        try {
            const response = await axiosInstance.get('/posts', {
                params: {
                    page: 1,
                    limit: 10,
                },
            });

            setPosts(response.data.data);
        } catch (error) {
            console.error('Error fetching posts:', error);
        }
    }, []);

    const handleVote = useCallback(
        async (postId: string, direction: 'up' | 'down') => {
            if (!isSignedIn) {
                openSignIn();
                return;
            }

            try {
                const token = await getToken({ template: 'default' });
                await axiosInstance.post(
                    `/posts/${postId}/vote`,
                    { direction },
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                await fetchPosts();
                toast.success(`Post ${direction}voted successfully!`, {
                    description: 'Your vote has been recorded.',
                });
            } catch (error: any) {
                console.error(`Error ${direction}voting post:`, error);
                toast.error(`Failed to ${direction}vote the post. Please try again.`, {
                    description: error.response?.data?.message || 'An unexpected error occurred.',
                });
            }
        },
        [isSignedIn, openSignIn, getToken, fetchPosts]
    );

    const handleUpVote = useCallback(
        (postId: string) => {
            handleVote(postId, 'up');
        },
        [handleVote]
    );

    const handleDownVote = useCallback(
        (postId: string) => {
            handleVote(postId, 'down');
        },
        [handleVote]
    );

    const handleAskButtonClick = useCallback(() => {
        if (!isSignedIn) {
            openSignIn();
        } else {
            router.push('/ask');
        }
    }, [isSignedIn, openSignIn, router]);

    const handleProfileClick = useCallback(() => {
        if (!isSignedIn) {
            openSignIn();
        } else {
            router.push('/profile');
        }
    }, [isSignedIn, openSignIn, router]);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

    const hasPosts = posts.length > 0;

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                {/* Top Actions */}
                <div className='flex justify-between items-center mb-8'>
                    <div>
                        <h1 className='text-2xl font-bold text-gray-900'>Community Q&A</h1>
                        <p className='text-gray-600 mt-1'>Ask questions and share knowledge with your team</p>
                    </div>
                    <div className='flex items-center space-x-3'>
                        <Button variant='outline' size='sm'>
                            <Filter className='h-4 w-4 mr-2' />
                            Filter
                        </Button>
                        <Button
                            onClick={handleAskButtonClick}
                            className='bg-[var(--primary-color)] hover:bg-[var(--primary-color-hover)]'
                        >
                            <Plus className='h-4 w-4 mr-2' />
                            Ask Question
                        </Button>
                    </div>
                </div>

                {/* Questions Feed */}
                <div className='space-y-4'>
                    {hasPosts &&
                        posts.map((post) => (
                            <PostCard
                                key={post.id}
                                post={post}
                                onUpVote={handleUpVote}
                                onDownVote={handleDownVote}
                                onProfileClick={handleProfileClick}
                            />
                        ))}
                </div>

                {/* Load More */}
                <div className='text-center mt-8'>
                    <Button variant='outline' size='lg'>
                        Load More Questions
                    </Button>
                </div>
            </div>
        </div>
    );
}
