'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
    ChevronUp,
    ChevronDown,
    Clock,
    CheckCircle2,
    MessageCircle,
    Paperclip,
    ImageIcon,
    FileText,
    Download,
    Search,
    File,
    FileSpreadsheet,
    MoreHorizontal,
    Bookmark,
    Share,
    Edit,
    Flag,
    Trash2,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useCallback, useMemo, memo } from 'react';
import { Post } from '@/types';
import { formatBytes } from '@/lib/utils';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';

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

interface PostCardProps {
    post: Post;
    onUpVote?: (id: string) => void;
    onDownVote?: (id: string) => void;
    onProfileClick?: () => void;
    onDelete?: (id: string) => void;
    setDeletePostId?: (id: string | null) => void;
    showAuthor?: boolean;
    isDetailed?: boolean;
    votingSize?: 'sm' | 'lg';
    userId?: string | null;
    deletePostId?: string | null;
    isDeleting?: boolean;
}

// Memoized post card component
const PostCard = memo(
    ({
        post,
        onUpVote,
        onDownVote,
        onProfileClick,
        onDelete,
        setDeletePostId,
        showAuthor = true,
        isDetailed = false,
        votingSize = 'sm',
        userId,
        deletePostId,
        isDeleting = false,
    }: PostCardProps) => {
        const handleUpVote = useCallback(() => onUpVote?.(post.id), [onUpVote, post.id]);
        const handleDownVote = useCallback(() => onDownVote?.(post.id), [onDownVote, post.id]);
        const handleDelete = useCallback(() => onDelete?.(post.id), [onDelete, post.id]);
        const handleSetDeletePostId = useCallback(() => setDeletePostId?.(post.id), [setDeletePostId, post.id]);
        const handleCancelDelete = useCallback(() => setDeletePostId?.(null), [setDeletePostId]);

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

        const handleDownloadFile = useCallback((e: React.MouseEvent, attachment: { url: string; name: string }) => {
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

        // Fixed delete confirmation handler
        const handleConfirmDelete = useCallback(() => {
            if (deletePostId === post.id && onDelete) {
                onDelete(post.id);
            }
        }, [deletePostId, post.id, onDelete]);

        const votingButtonClass = votingSize === 'lg' ? 'p-2 h-10 w-10' : 'p-1 h-8 w-8';
        const votingTextClass = votingSize === 'lg' ? 'text-2xl font-bold' : 'text-lg font-semibold';
        const votingMinWidth = votingSize === 'lg' ? 'min-w-[80px]' : 'min-w-[60px]';
        const votingSpacing = votingSize === 'lg' ? 'space-y-2' : 'space-y-1';

        const contentPadding = isDetailed ? 'p-8' : 'p-6';
        const spacing = isDetailed ? 'space-x-6' : 'space-x-4';

        return (
            <Card className='hover:shadow-md transition-shadow'>
                <CardContent className={contentPadding}>
                    <div className={`flex ${spacing}`}>
                        {/* Voting Section */}
                        <div className={`flex flex-col items-center ${votingSpacing} ${votingMinWidth}`}>
                            <Button
                                onClick={handleUpVote}
                                variant='ghost'
                                size='sm'
                                className={votingButtonClass}
                                disabled={!onUpVote}
                            >
                                <ChevronUp className={votingSize === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
                            </Button>
                            <span className={`${votingTextClass} text-gray-700`}>{post.votes}</span>
                            <Button
                                onClick={handleDownVote}
                                variant='ghost'
                                size='sm'
                                className={votingButtonClass}
                                disabled={!onDownVote}
                            >
                                <ChevronDown className={votingSize === 'lg' ? 'h-5 w-5' : 'h-4 w-4'} />
                            </Button>
                            {post.hasAcceptedAnswer && (
                                <CheckCircle2
                                    className={`${
                                        votingSize === 'lg' ? 'h-6 w-6 mt-2' : 'h-5 w-5'
                                    } text-green-600 flex-shrink-0`}
                                />
                            )}
                        </div>

                        {/* Content Section */}
                        <div className='flex-1'>
                            <div className='flex items-start justify-between mb-3'>
                                <div className='flex items-center space-x-3'>
                                    <Badge className={`text-xs ${typeColor}`}>{post.type.toUpperCase()}</Badge>
                                    {isDetailed ? (
                                        <h1
                                            className={`${
                                                votingSize === 'lg' ? 'text-2xl' : 'text-lg'
                                            } font-bold text-gray-900`}
                                        >
                                            {post.title}
                                        </h1>
                                    ) : (
                                        <Link href={`/question/${post.id}`}>
                                            <h3 className='text-lg font-semibold text-gray-900 hover:text-[var(--primary-color-hover)] cursor-pointer'>
                                                {post.title}
                                            </h3>
                                        </Link>
                                    )}
                                </div>
                                {!isDetailed && post.hasAcceptedAnswer && (
                                    <CheckCircle2 className='h-5 w-5 text-green-600 ml-2 flex-shrink-0' />
                                )}
                                {/* Actions */}
                                {userId && (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant='ghost' size='sm' className='h-8 w-8 p-0'>
                                                <MoreHorizontal className='h-4 w-4' />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align='end' className='w-48'>
                                            <DropdownMenuItem>
                                                <Bookmark className='h-4 w-4 mr-2' />
                                                Save Post
                                            </DropdownMenuItem>
                                            <DropdownMenuItem>
                                                <Share className='h-4 w-4 mr-2' />
                                                Share
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            {userId === post.author.clerkId && (
                                                <DropdownMenuItem>
                                                    <Edit className='h-4 w-4 mr-2' />
                                                    Edit Post
                                                </DropdownMenuItem>
                                            )}
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem className='text-red-600'>
                                                <Flag className='h-4 w-4 mr-2' />
                                                Report Post
                                            </DropdownMenuItem>
                                            {userId === post.author.clerkId && (
                                                <DropdownMenuItem onClick={handleSetDeletePostId} className='text-red-600'>
                                                    <Trash2 className='h-4 w-4 mr-2' />
                                                    Delete Post
                                                </DropdownMenuItem>
                                            )}
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                )}
                            </div>

                            <div className={`prose max-w-none ${isDetailed ? 'mb-6' : 'mb-4'}`}>
                                {isDetailed ? (
                                    <div
                                        className='text-gray-700 whitespace-pre-line'
                                        suppressHydrationWarning
                                        dangerouslySetInnerHTML={{ __html: post.content }}
                                    />
                                ) : (
                                    <p
                                        className='text-gray-600 line-clamp-2'
                                        dangerouslySetInnerHTML={{ __html: post.content }}
                                    />
                                )}
                            </div>

                            {post.attachments && post.attachments.length > 0 && (
                                <div className={isDetailed ? 'mb-6' : 'mb-4'}>
                                    <div className='flex items-center gap-2 mb-3'>
                                        <Paperclip className='h-4 w-4 text-gray-500' />
                                        <span className='text-sm font-medium text-gray-700'>
                                            {post.attachments.length} attachment{post.attachments.length > 1 ? 's' : ''}
                                        </span>
                                    </div>
                                    <div
                                        className={`grid grid-cols-1 sm:grid-cols-2 ${
                                            isDetailed ? 'gap-4' : 'lg:grid-cols-3 gap-3'
                                        }`}
                                    >
                                        {post.attachments.map((attachment, index) => {
                                            const isImage = isImageType(attachment.type);
                                            const formattedSize = formatBytes(parseInt(attachment.size));

                                            return (
                                                <Card
                                                    key={attachment._id || index}
                                                    className={`${
                                                        isDetailed ? 'p-4 bg-gray-50' : 'p-3 bg-gray-50'
                                                    } hover:bg-gray-100 transition-colors border-gray-200 cursor-pointer hover:shadow-md`}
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
                                                                <Image
                                                                    src={attachment.url || '/placeholder.svg'}
                                                                    alt={attachment.name}
                                                                    width={128}
                                                                    height={128}
                                                                    className={`w-full ${
                                                                        isDetailed ? 'h-32' : 'h-24'
                                                                    } object-cover rounded border`}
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
                                                                    className={`${
                                                                        isDetailed ? 'p-2 h-8 w-8' : 'p-1 h-6 w-6'
                                                                    } flex-shrink-0`}
                                                                    onClick={(e) => handleDownloadFile(e, attachment)}
                                                                >
                                                                    <Download
                                                                        className={isDetailed ? 'h-4 w-4' : 'h-3 w-3'}
                                                                    />
                                                                </Button>
                                                            </div>
                                                            <div className='text-xs text-gray-500'>{formattedSize}</div>
                                                        </div>
                                                    ) : (
                                                        <div className='space-y-2'>
                                                            <div className='flex items-center justify-between'>
                                                                <div
                                                                    className={`flex items-center ${
                                                                        isDetailed ? 'gap-3' : 'gap-2'
                                                                    } min-w-0`}
                                                                >
                                                                    {getFileIcon(attachment.type)}
                                                                    <div className='min-w-0'>
                                                                        <div className='text-sm font-medium text-gray-700 truncate'>
                                                                            {attachment.name}
                                                                        </div>
                                                                        <div className='text-xs text-gray-500'>
                                                                            {isDetailed
                                                                                ? attachment.size
                                                                                : getFileTypeLabel(attachment.type)}
                                                                        </div>
                                                                    </div>
                                                                </div>
                                                                <Button
                                                                    variant='ghost'
                                                                    size='sm'
                                                                    className={`${
                                                                        isDetailed ? 'p-2 h-8 w-8' : 'p-1 h-6 w-6'
                                                                    } flex-shrink-0`}
                                                                    onClick={(e) => handleDownloadFile(e, attachment)}
                                                                >
                                                                    <Download
                                                                        className={isDetailed ? 'h-4 w-4' : 'h-3 w-3'}
                                                                    />
                                                                </Button>
                                                            </div>
                                                            {!isDetailed && (
                                                                <div className='text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded'>
                                                                    {formattedSize}
                                                                </div>
                                                            )}
                                                        </div>
                                                    )}
                                                </Card>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Tags */}
                            <div className={`flex flex-wrap gap-2 ${isDetailed ? 'mb-6' : 'mb-4'}`}>
                                {post.tags.map((tag) => (
                                    <Badge
                                        key={tag}
                                        variant='secondary'
                                        className={`${isDetailed ? 'text-sm px-3 py-1' : 'text-xs'}`}
                                    >
                                        {tag}
                                    </Badge>
                                ))}
                            </div>

                            {/* Meta Information */}
                            <div className={`flex items-center justify-between ${isDetailed ? 'pt-4 border-t' : ''}`}>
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
                                {showAuthor && (
                                    <div
                                        onClick={onProfileClick}
                                        className={`flex items-center ${isDetailed ? 'space-x-3' : 'space-x-2'} ${
                                            onProfileClick ? 'cursor-pointer' : ''
                                        }`}
                                    >
                                        <Avatar className={isDetailed ? 'h-10 w-10' : 'h-8 w-8'}>
                                            <AvatarImage
                                                src={post.author.avatar || '/placeholder.svg'}
                                                alt={post.author.name}
                                            />
                                            <AvatarFallback className={isDetailed ? '' : ''}>
                                                {authorInitials}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className='text-sm'>
                                            <div className='font-medium text-gray-900'>{post.author.name}</div>
                                            <div className='text-gray-500'>{post.author.role}</div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Delete Confirmation Dialog */}
                    <AlertDialog open={deletePostId === post.id} onOpenChange={handleCancelDelete}>
                        <AlertDialogContent>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Delete Post</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to delete this post? This action cannot be undone and will
                                    permanently remove the post and all its answers.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel onClick={handleCancelDelete}>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    onClick={handleConfirmDelete}
                                    className='bg-red-600 hover:bg-red-700'
                                    disabled={isDeleting}
                                >
                                    {isDeleting && deletePostId === post.id ? 'Deleting...' : 'Delete'}
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>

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
                                        <Image
                                            src={previewFile.url || '/placeholder.svg'}
                                            alt={previewFile.name}
                                            width={256}
                                            height={256}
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

export default PostCard;
