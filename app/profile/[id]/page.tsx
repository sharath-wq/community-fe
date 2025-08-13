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
    Filter,
    Paperclip,
    ImageIcon,
    FileText,
    Download,
    Calendar,
} from 'lucide-react';
import { Post } from '@/types';
import { auth } from '@clerk/nextjs/server';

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

async function getPostByUserId() {
    const { getToken } = await auth(); // await here
    const token = await getToken({ template: 'default' });

    const res = await fetch(`http://localhost:3001/posts/user/my-posts`, {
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

async function getUser() {
    const { userId, getToken } = await auth();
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
    const userPosts = await getPostByUserId();
    const user = await getUser();

    console.log('User Posts:', userPosts);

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
                                        .map((n: any) => n[0])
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
                                    {/* <Button variant='outline'>Follow</Button> */}
                                </div>

                                {/* Stats Grid */}
                                {/* <div className='grid grid-cols-2 md:grid-cols-4 gap-4'>
                                    <div className='text-center p-4 bg-blue-50 rounded-lg'>
                                        <div className='text-2xl font-bold text-blue-600'>{user.stats.totalPosts}</div>
                                        <div className='text-sm text-gray-600'>Posts</div>
                                    </div>
                                    <div className='text-center p-4 bg-green-50 rounded-lg'>
                                        <div className='text-2xl font-bold text-green-600'>{user.stats.totalAnswers}</div>
                                        <div className='text-sm text-gray-600'>Answers</div>
                                    </div>
                                    <div className='text-center p-4 bg-purple-50 rounded-lg'>
                                        <div className='text-2xl font-bold text-purple-600'>{user.stats.reputation}</div>
                                        <div className='text-sm text-gray-600'>Reputation</div>
                                    </div>
                                    <div className='text-center p-4 bg-orange-50 rounded-lg'>
                                        <div className='text-2xl font-bold text-orange-600'>
                                            {user.stats.acceptedAnswers}
                                        </div>
                                        <div className='text-sm text-gray-600'>Accepted</div>
                                    </div>
                                </div> */}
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
                        <Button variant='outline' size='sm'>
                            <Filter className='h-4 w-4 mr-2' />
                            Filter
                        </Button>
                    </div>
                </div>

                {/* Posts Feed */}
                <div className='space-y-4'>
                    {userPosts.map((post) => (
                        <Card key={post.id} className='hover:shadow-md transition-shadow'>
                            <CardContent className='p-6'>
                                <div className='flex space-x-4'>
                                    {/* Voting Section */}
                                    <div className='flex flex-col items-center space-y-1 min-w-[60px]'>
                                        <Button variant='ghost' size='sm' className='p-1 h-8 w-8'>
                                            <ChevronUp className='h-4 w-4' />
                                        </Button>
                                        <span className='text-lg font-semibold text-gray-700'>{post.votes}</span>
                                        <Button variant='ghost' size='sm' className='p-1 h-8 w-8'>
                                            <ChevronDown className='h-4 w-4' />
                                        </Button>
                                    </div>

                                    {/* Content Section */}
                                    <div className='flex-1'>
                                        <div className='flex items-start justify-between mb-3'>
                                            <div className='flex items-center space-x-3'>
                                                <Badge className={`text-xs ${getTypeColor(post.type)}`}>
                                                    {post.type.toUpperCase()}
                                                </Badge>
                                                <h3 className='text-lg font-semibold text-gray-900 hover:text-blue-600 cursor-pointer'>
                                                    {post.title}
                                                </h3>
                                            </div>
                                            {post.hasAcceptedAnswer && (
                                                <CheckCircle2 className='h-5 w-5 text-green-600 ml-2 flex-shrink-0' />
                                            )}
                                        </div>

                                        <p className='text-gray-600 mb-4 line-clamp-2'>{post.content}</p>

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
                                                                    <img
                                                                        src={attachment.url || '/placeholder.svg'}
                                                                        alt={attachment.name}
                                                                        className='w-full h-24 object-cover rounded border'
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
                                                                        {attachment.size}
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
                        Load More Posts
                    </Button>
                </div>
            </div>
        </div>
    );
}
