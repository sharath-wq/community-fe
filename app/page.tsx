'use client';

import { Button } from '@/components/ui/button';
import { Plus, Filter } from 'lucide-react';
import { useAuth, useClerk } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useCallback } from 'react';
import { Post } from '@/types';
import axios from 'axios';
import { toast } from 'sonner';
import PostCard from '@/components/PostCard'; // Import the reusable component

// Create axios instance outside component to avoid recreation
const axiosInstance = axios.create({
    baseURL: 'http://localhost:3001',
    headers: {
        'Content-Type': 'application/json',
    },
});

export default function QAFeedPage() {
    const { isSignedIn, getToken, userId } = useAuth();
    const router = useRouter();
    const { openSignIn } = useClerk();
    const [posts, setPosts] = useState<Post[]>([]);
    const [isDeleting, setIsDeleting] = useState(false);
    const [deletePostId, setDeletePostId] = useState<string | null>(null);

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
            toast.error('Failed to fetch posts. Please try again.');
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
            } catch (error: unknown) {
                console.error(`Error ${direction}voting post:`, error);
                let errorMessage = 'An unexpected error occurred.';
                if (axios.isAxiosError(error) && error.response) {
                    errorMessage = error.response.data.message;
                }
                toast.error(`Failed to ${direction}vote the post. Please try again.`, {
                    description: errorMessage,
                });
            }
        },
        [isSignedIn, openSignIn, getToken, fetchPosts]
    );

    const handleDelete = useCallback(
        async (postId: string) => {
            console.log(`Deleting post with ID: ${postId}`);

            try {
                setIsDeleting(true);

                // Get the JWT token
                const token = await getToken({ template: 'default' });

                if (!token) {
                    throw new Error('No authentication token found');
                }

                // Make the DELETE request
                const response = await fetch(`http://localhost:3001/posts/${postId}`, {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`,
                        'Content-Type': 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error(`Failed to delete post: ${response.status} ${response.statusText}`);
                }

                // Update the local state to remove the deleted post
                setPosts((prevPosts) => prevPosts.filter((post) => post.id !== postId));

                console.log(`Post ${postId} deleted successfully`);
                toast.success('Post deleted successfully');
            } catch (error) {
                console.error('Error deleting post:', error);

                // Handle different types of errors
                if (error instanceof Error) {
                    toast.error(`Failed to delete post: ${error.message}`);
                } else {
                    toast.error('An unexpected error occurred while deleting the post');
                }
            } finally {
                setIsDeleting(false);
                setDeletePostId(null);
            }
        },
        [getToken]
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
                                showAuthor={true}
                                isDetailed={false}
                                votingSize='sm'
                                userId={userId || null}
                                onDelete={handleDelete}
                                deletePostId={deletePostId}
                                isDeleting={isDeleting}
                                setDeletePostId={setDeletePostId}
                            />
                        ))}
                </div>

                {/* Load More */}
                {posts.length > 0 && (
                    <div className='text-center mt-8'>
                        <Button variant='outline' size='lg'>
                            Load More Questions
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
