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
} from 'lucide-react';
// import { posts } from '@/constants';
import Image from 'next/image';
import Link from 'next/link';
import { useAuth, useClerk } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Post } from '@/types';
import axios from 'axios';
import { formatBytes } from '@/lib/utils';

export default function QAFeedPage() {
    const { isSignedIn, getToken } = useAuth();
    const router = useRouter();
    const { openSignIn } = useClerk(); // Clerk helper
    const [posts, setPosts] = useState<Post[] | []>([]);

    const fetchPosts = async () => {
        try {
            const response = await axios.get('http://localhost:3001/posts', {
                params: {
                    page: 1,
                    limit: 10,
                },
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            setPosts(response.data.data); // or response.data.data if API wraps the data
        } catch (error) {
            console.error('Error fetching posts:', error);
        }
    };

    const handleUpVote = async (postId: string) => {
        console.log('Upvoting post:', postId);

        if (!isSignedIn) {
            openSignIn();
            return;
        }
        try {
            const token = await getToken({ template: 'default' });
            await axios.post(
                `http://localhost:3001/posts/${postId}/vote`,
                {
                    direction: 'up',
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            // Optionally, refetch posts or update state to reflect the new vote
            fetchPosts();
        } catch (error) {
            console.error('Error upvoting post:', error);
        }
    };

    const handleDownVote = async (postId: string) => {
        if (!isSignedIn) {
            openSignIn();
            return;
        }
        try {
            const token = await getToken();
            await axios.post(
                `http://localhost:3001/posts/${postId}/vote`,
                {
                    direction: 'down',
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );
            // Optionally, refetch posts or update state to reflect the new vote
            fetchPosts();
        } catch (error) {
            console.error('Error upvoting post:', error);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleAskButtonClick = () => {
        // Check if the user is authenticated
        if (!isSignedIn) {
            // Redirect to login page if not authenticated
            openSignIn();
        } else {
            // Redirect to the ask question page if authenticated
            router.push('/ask');
        }
    };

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

                {/* Stats Bar */}
                {/* <div className='grid grid-cols-1 md:grid-cols-4 gap-4 mb-8'>
                    <Card className='p-4'>
                        <div className='text-2xl font-bold text-blue-600'>247</div>
                        <div className='text-sm text-gray-600'>Total Questions</div>
                    </Card>
                    <Card className='p-4'>
                        <div className='text-2xl font-bold text-green-600'>189</div>
                        <div className='text-sm text-gray-600'>Answered</div>
                    </Card>
                    <Card className='p-4'>
                        <div className='text-2xl font-bold text-orange-600'>58</div>
                        <div className='text-sm text-gray-600'>Unanswered</div>
                    </Card>
                    <Card className='p-4'>
                        <div className='text-2xl font-bold text-purple-600'>1.2k</div>
                        <div className='text-sm text-gray-600'>Total Answers</div>
                    </Card>
                </div> */}

                {/* Questions Feed */}
                <div className='space-y-4'>
                    {posts.length &&
                        posts.map((post) => (
                            <Card key={post.id} className='hover:shadow-md transition-shadow'>
                                <CardContent className='p-6'>
                                    <div className='flex space-x-4'>
                                        {/* Voting Section */}
                                        <div className='flex flex-col items-center space-y-1 min-w-[60px]'>
                                            <Button
                                                onClick={() => handleUpVote(post.id)}
                                                variant='ghost'
                                                size='sm'
                                                className='p-1 h-8 w-8'
                                            >
                                                <ChevronUp className='h-4 w-4' />
                                            </Button>
                                            <span className='text-lg font-semibold text-gray-700'>{post.votes}</span>
                                            <Button
                                                onClick={() => handleDownVote(post.id)}
                                                variant='ghost'
                                                size='sm'
                                                className='p-1 h-8 w-8'
                                            >
                                                <ChevronDown className='h-4 w-4' />
                                            </Button>
                                        </div>

                                        {/* Content Section */}
                                        <div className='flex-1'>
                                            <div className='flex items-start justify-between mb-3'>
                                                <Link href={`/question/${post.id}`}>
                                                    <h3 className='text-lg font-semibold text-gray-900 hover:text-[var(--primary-color-hover)] cursor-pointer'>
                                                        {post.title}
                                                    </h3>
                                                </Link>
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
                                                            {post.attachments.length} attachment
                                                            {post.attachments.length > 1 ? 's' : ''}
                                                        </span>
                                                    </div>
                                                    <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3'>
                                                        {post.attachments.map((attachment, index) => (
                                                            <div
                                                                key={index}
                                                                className='border rounded-lg p-3 bg-gray-50 hover:bg-gray-100 transition-colors'
                                                            >
                                                                {attachment.type === 'image' ? (
                                                                    <div className='space-y-2'>
                                                                        <Image
                                                                            src={attachment.url || '/placeholder.svg'}
                                                                            alt={attachment.name}
                                                                            className='w-full h-24 object-cover rounded border'
                                                                            width={200}
                                                                            height={150}
                                                                        />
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
                                                                            >
                                                                                <Download className='h-3 w-3' />
                                                                            </Button>
                                                                        </div>
                                                                        <div className='text-xs text-gray-500'>
                                                                            {formatBytes(+attachment.size)}
                                                                        </div>
                                                                    </div>
                                                                ) : (
                                                                    <div className='flex items-center justify-between'>
                                                                        <div className='flex items-center gap-2 min-w-0'>
                                                                            <FileText className='h-4 w-4 text-gray-600 flex-shrink-0' />
                                                                            <div className='min-w-0'>
                                                                                <div className='text-sm font-medium text-gray-700 truncate'>
                                                                                    {attachment.name}
                                                                                </div>
                                                                                <div className='text-xs text-gray-500'>
                                                                                    {attachment.size}
                                                                                </div>
                                                                            </div>
                                                                        </div>
                                                                        <Button
                                                                            variant='ghost'
                                                                            size='sm'
                                                                            className='p-1 h-6 w-6 flex-shrink-0'
                                                                        >
                                                                            <Download className='h-3 w-3' />
                                                                        </Button>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        ))}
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
                                                <div className='flex items-center space-x-2'>
                                                    <Avatar className='h-8 w-8'>
                                                        <AvatarImage
                                                            src={post.author.avatar || '/placeholder.svg'}
                                                            alt={post.author.name}
                                                        />
                                                        <AvatarFallback>
                                                            {post.author.name
                                                                .split(' ')
                                                                .map((n) => n[0])
                                                                .join('')}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className='text-sm'>
                                                        <div className='font-medium text-gray-900'>{post.author.name}</div>
                                                        <div className='text-gray-500'>{post.author.role}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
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
