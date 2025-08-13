import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Filter, Calendar } from 'lucide-react';
import { Post } from '@/types';
import { auth } from '@clerk/nextjs/server';
import PostCard from '@/components/PostCard'; // Import the reusable component
import NotAuthorized from '@/components/NotAuthorized';
import PostFilter from '@/components/PostFilter';

async function getPostByUserId() {
    const { getToken } = await auth();
    const token = await getToken({ template: 'default' });

    const res = await fetch(`http://localhost:3001/posts/user/my-posts?page=1&limit=10`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!res.ok) throw new Error('Failed to fetch post');

    const data = await res.json();
    return data.data as Post[];
}

async function getUser(userId: string) {
    const { getToken } = await auth();
    const token = await getToken({ template: 'default' });

    const res = await fetch(`http://localhost:3001/users/${userId}`, {
        headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
    });

    if (!res.ok) throw new Error('Failed to fetch user');

    const data = await res.json();
    return data;
}

export default async function ProfilePage() {
    const { userId } = await auth();

    if (!userId) {
        return <NotAuthorized />;
    }

    const userPosts = await getPostByUserId();
    const user = await getUser(userId);

    const handleFilterChange = (filters: any) => {
        console.log('Filters changed:', filters);
    };

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                {/* Profile Header */}
                <Card className='mb-8'>
                    <CardContent className='p-8'>
                        <div className='flex items-start space-x-6'>
                            <Avatar className='h-24 w-24'>
                                <AvatarImage src={user.avatar || '/placeholder.svg'} alt={user.name} />
                                <AvatarFallback className='text-2xl'>
                                    {user.name
                                        .split(' ')
                                        .map((n: string) => n[0])
                                        .join('')}
                                </AvatarFallback>
                            </Avatar>

                            <div className='flex-1'>
                                <div className='flex items-center justify-between mb-4'>
                                    <div>
                                        <h1 className='text-3xl font-bold text-gray-900'>{user.name}</h1>
                                        <p className='text-lg text-gray-600 mt-1'>{user.role}</p>
                                        <div className='flex items-center space-x-2 mt-2 text-sm text-gray-500'>
                                            <Calendar className='h-4 w-4' />
                                            <span>Joined {user.joinDate}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Posts Section */}
                <div className='flex justify-between items-center mb-6'>
                    <div>
                        <h2 className='text-2xl font-bold text-gray-900'>Posts by {user.name}</h2>
                        <p className='text-gray-600 mt-1'>{userPosts.length} posts found</p>
                    </div>
                    <div className='flex items-center space-x-3'>
                        <PostFilter showAuthorFilter={false} />
                    </div>
                </div>

                {/* Posts Feed */}
                <div className='space-y-4'>
                    {userPosts.map((post) => (
                        <PostCard
                            key={post.id}
                            post={post}
                            showAuthor={false}
                            isDetailed={false}
                            votingSize='sm'
                            // No voting handlers since this is profile view (read-only)
                        />
                    ))}
                </div>

                {/* Load More */}
                {userPosts.length && (
                    <div className='text-center mt-8'>
                        <Button variant='outline' size='lg'>
                            Load More Posts
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
