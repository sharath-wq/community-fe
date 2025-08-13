import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Textarea } from '@/components/ui/textarea';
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
    Send,
    Plus,
} from 'lucide-react';
import { answers, questionData } from '@/constants';
import { Post } from '@/types';
import { formatBytes } from '@/lib/utils';

async function getPost(id: string) {
    const res = await fetch(`http://localhost:3001/posts/${id}`, {
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store', // optional: ensures fresh data
    });

    if (!res.ok) throw new Error('Failed to fetch post');

    const data = await res.json();

    console.log('Fetched post:', data);
    console.log('attachments:', data.data.attachments);

    return data.data as Post;
}

export default async function QuestionPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await getPost(id);
    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                {/* Question Card */}
                <Card className='mb-8'>
                    <CardContent className='p-8'>
                        <div className='flex space-x-6'>
                            {/* Voting Section */}
                            <div className='flex flex-col items-center space-y-2 min-w-[80px]'>
                                <Button variant='ghost' size='sm' className='p-2 h-10 w-10'>
                                    <ChevronUp className='h-5 w-5' />
                                </Button>
                                <span className='text-2xl font-bold text-gray-700'>{post && post.votes}</span>
                                <Button variant='ghost' size='sm' className='p-2 h-10 w-10'>
                                    <ChevronDown className='h-5 w-5' />
                                </Button>
                                {post && post.hasAcceptedAnswer && <CheckCircle2 className='h-6 w-6 text-green-600 mt-2' />}
                            </div>

                            {/* Content Section */}
                            <div className='flex-1'>
                                <h1 className='text-2xl font-bold text-gray-900 mb-4'>{post && post.title}</h1>

                                <div className='prose max-w-none mb-6'>
                                    <div
                                        className='text-gray-700 whitespace-pre-line'
                                        suppressHydrationWarning
                                        dangerouslySetInnerHTML={{ __html: post.content }}
                                    />
                                </div>

                                {/* Attachments */}
                                {post && post.attachments && post && post.attachments.length > 0 && (
                                    <div className='mb-6'>
                                        <div className='flex items-center gap-2 mb-4'>
                                            <Paperclip className='h-4 w-4 text-gray-500' />
                                            <span className='text-sm font-medium text-gray-700'>
                                                {post && post.attachments.length} attachment
                                                {post && post.attachments.length > 1 ? 's' : ''}
                                            </span>
                                        </div>
                                        <div className='grid grid-cols-1 sm:grid-cols-2 gap-4'>
                                            {post &&
                                                post.attachments.map((attachment, index) => (
                                                    <div
                                                        key={index}
                                                        className='border rounded-lg p-4 bg-gray-50 hover:bg-gray-100 transition-colors'
                                                    >
                                                        {['jpeg', 'jpg', 'png', 'gif', 'webp'].includes(attachment.type) ? (
                                                            <div className='space-y-3'>
                                                                <img
                                                                    src={attachment.url || '/placeholder.svg'}
                                                                    alt={attachment.name}
                                                                    className='w-full h-32 object-cover rounded border'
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
                                                                        className='p-1 h-8 w-8 flex-shrink-0'
                                                                    >
                                                                        <Download className='h-4 w-4' />
                                                                    </Button>
                                                                </div>
                                                                <div className='text-xs text-gray-500'>
                                                                    {formatBytes(+attachment.size)}
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            <div className='flex items-center justify-between'>
                                                                <div className='flex items-center gap-3 min-w-0'>
                                                                    <FileText className='h-5 w-5 text-gray-600 flex-shrink-0' />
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
                                                                    className='p-2 h-8 w-8 flex-shrink-0'
                                                                >
                                                                    <Download className='h-4 w-4' />
                                                                </Button>
                                                            </div>
                                                        )}
                                                    </div>
                                                ))}
                                        </div>
                                    </div>
                                )}

                                {/* Tags */}
                                <div className='flex flex-wrap gap-2 mb-6'>
                                    {post &&
                                        post.tags.map((tag) => (
                                            <Badge key={tag} variant='secondary' className='text-sm px-3 py-1'>
                                                {tag}
                                            </Badge>
                                        ))}
                                </div>

                                {/* Question Meta */}
                                <div className='flex items-center justify-between pt-4 border-t'>
                                    <div className='flex items-center space-x-4 text-sm text-gray-500'>
                                        <div className='flex items-center space-x-1'>
                                            <MessageCircle className='h-4 w-4' />
                                            <span>{post && post.answers} answers</span>
                                        </div>
                                        <div className='flex items-center space-x-1'>
                                            <Clock className='h-4 w-4' />
                                            <span>{post && post.timestamp}</span>
                                        </div>
                                    </div>

                                    {/* Author Info */}
                                    <div className='flex items-center space-x-3'>
                                        <Avatar className='h-10 w-10'>
                                            <AvatarImage
                                                src={(post && post.author.avatar) || '/placeholder.svg'}
                                                alt={post && post.author.name}
                                            />
                                            <AvatarFallback>
                                                {post &&
                                                    post.author.name
                                                        ?.split(' ')
                                                        ?.map((n) => n[0])
                                                        ?.join('')}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className='text-sm'>
                                            <div className='font-medium text-gray-900'>{post && post.author.name}</div>
                                            <div className='text-gray-500'>{post && post.author.role}</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Answers Section */}
                <div className='mb-8'>
                    <h2 className='text-xl font-bold text-gray-900 mb-6'>
                        {answers.length} Answer{answers.length !== 1 ? 's' : ''}
                    </h2>

                    <div className='space-y-6'>
                        {answers.map((answer) => (
                            <Card key={answer.id} className={answer.isAccepted ? 'border-green-200 bg-green-50' : ''}>
                                <CardContent className='p-6'>
                                    <div className='flex space-x-4'>
                                        {/* Voting Section */}
                                        <div className='flex flex-col items-center space-y-1 min-w-[60px]'>
                                            <Button variant='ghost' size='sm' className='p-1 h-8 w-8'>
                                                <ChevronUp className='h-4 w-4' />
                                            </Button>
                                            <span className='text-lg font-semibold text-gray-700'>{answer.votes}</span>
                                            <Button variant='ghost' size='sm' className='p-1 h-8 w-8'>
                                                <ChevronDown className='h-4 w-4' />
                                            </Button>
                                            {answer.isAccepted && <CheckCircle2 className='h-5 w-5 text-green-600 mt-2' />}
                                        </div>

                                        {/* Answer Content */}
                                        <div className='flex-1'>
                                            {answer.isAccepted && (
                                                <div className='flex items-center gap-2 mb-3'>
                                                    <CheckCircle2 className='h-4 w-4 text-green-600' />
                                                    <span className='text-sm font-medium text-green-700'>
                                                        Accepted Answer
                                                    </span>
                                                </div>
                                            )}

                                            <div className='prose max-w-none mb-4'>
                                                <p className='text-gray-700 whitespace-pre-line'>{answer.content}</p>
                                            </div>

                                            {/* Answer Attachments */}
                                            {answer.attachments && answer.attachments.length > 0 && (
                                                <div className='mb-4'>
                                                    <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                                                        {answer.attachments.map((attachment, index) => (
                                                            <div
                                                                key={index}
                                                                className='border rounded-lg p-3 bg-white hover:bg-gray-50 transition-colors'
                                                            >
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
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            )}

                                            {/* Answer Meta */}
                                            <div className='flex items-center justify-between pt-3 border-t'>
                                                <div className='flex items-center space-x-1 text-sm text-gray-500'>
                                                    <Clock className='h-4 w-4' />
                                                    <span>{answer.timestamp}</span>
                                                </div>

                                                {/* Answer Author */}
                                                <div className='flex items-center space-x-2'>
                                                    <Avatar className='h-8 w-8'>
                                                        <AvatarImage
                                                            src={answer.author.avatar || '/placeholder.svg'}
                                                            alt={answer.author.name}
                                                        />
                                                        <AvatarFallback>
                                                            {answer.author.name
                                                                .split(' ')
                                                                .map((n) => n[0])
                                                                .join('')}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className='text-sm'>
                                                        <div className='font-medium text-gray-900'>
                                                            {answer.author.name}
                                                        </div>
                                                        <div className='text-gray-500'>{answer.author.role}</div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Answer Form */}
                <Card>
                    <CardContent className='p-6'>
                        <h3 className='text-lg font-semibold text-gray-900 mb-4'>Your Answer</h3>
                        <div className='space-y-4'>
                            <Textarea
                                placeholder='Write your answer here... Be specific and provide helpful details.'
                                className='min-h-[120px] resize-none'
                            />

                            {/* Attachment Section */}
                            <div className='flex items-center justify-between'>
                                <Button variant='outline' size='sm'>
                                    <Plus className='h-4 w-4 mr-2' />
                                    Add Attachment
                                </Button>
                                <Button className='bg-[var(--primary-color)] hover:bg-[var(--primary-color-hover)] text-white'>
                                    <Send className='h-4 w-4 mr-2' />
                                    Post Answer
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
