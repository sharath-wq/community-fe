'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ChevronUp, ChevronDown, Clock, CheckCircle2, FileText, Download, MessageCircle, Send } from 'lucide-react';
import { useCallback, useMemo, memo, useState } from 'react';
import { sampleComments } from '@/constants';
import MentionInput from './MentionInput';

interface Answer {
    id: number;
    content: string;
    votes: number;
    isAccepted: boolean;
    timestamp: string;
    author: {
        name: string;
        role: string;
        avatar?: string;
    };
    attachments?: Array<{
        name: string;
        size: string;
        url?: string;
    }>;
}

interface AnswerCardProps {
    answer: Answer;
    onUpVote?: (id: string) => void;
    onDownVote?: (id: string) => void;
}

const AnswerCard = memo(({ answer, onUpVote, onDownVote }: AnswerCardProps) => {
    const handleUpVote = useCallback(() => onUpVote?.(answer.id.toString()), [onUpVote, answer.id]);
    const handleDownVote = useCallback(() => onDownVote?.(answer.id.toString()), [onDownVote, answer.id]);

    const authorInitials = useMemo(
        () =>
            answer.author.name
                .split(' ')
                .map((n) => n[0])
                .join(''),
        [answer.author.name]
    );

    const [comments, setComments] = useState(sampleComments);
    const [commentInputs, setCommentInputs] = useState<{ [key: number]: string }>({});
    const [showCommentForm, setShowCommentForm] = useState<{ [key: number]: boolean }>({});

    const handleCommentSubmit = (answerId: number) => {
        const commentText = commentInputs[answerId];
        if (!commentText?.trim()) return;

        const newComment = {
            id: Date.now(),
            answerId,
            content: commentText,
            author: {
                name: 'Current User',
                avatar: '/professional-person.png',
            },
            timestamp: 'just now',
        };

        setComments((prev) => [...prev, newComment]);
        setCommentInputs((prev) => ({ ...prev, [answerId]: '' }));
        setShowCommentForm((prev) => ({ ...prev, [answerId]: false }));
    };

    const handleCommentInputChange = (answerId: number, value: string) => {
        setCommentInputs((prev) => ({ ...prev, [answerId]: value }));
    };

    const toggleCommentForm = (answerId: number) => {
        setShowCommentForm((prev) => ({ ...prev, [answerId]: !prev[answerId] }));
    };

    return (
        <Card className={answer.isAccepted ? 'border-green-200 bg-green-50' : ''}>
            <CardContent className='p-6'>
                <div className='flex space-x-4'>
                    {/* Voting Section */}
                    <div className='flex flex-col items-center space-y-1 min-w-[60px]'>
                        <Button
                            onClick={handleUpVote}
                            variant='ghost'
                            size='sm'
                            className='p-1 h-8 w-8'
                            disabled={!onUpVote}
                        >
                            <ChevronUp className='h-4 w-4' />
                        </Button>
                        <span className='text-lg font-semibold text-gray-700'>{answer.votes}</span>
                        <Button
                            onClick={handleDownVote}
                            variant='ghost'
                            size='sm'
                            className='p-1 h-8 w-8'
                            disabled={!onDownVote}
                        >
                            <ChevronDown className='h-4 w-4' />
                        </Button>
                        {answer.isAccepted && <CheckCircle2 className='h-5 w-5 text-green-600 mt-2' />}
                    </div>

                    {/* Answer Content */}
                    <div className='flex-1'>
                        {answer.isAccepted && (
                            <div className='flex items-center gap-2 mb-3'>
                                <CheckCircle2 className='h-4 w-4 text-green-600' />
                                <span className='text-sm font-medium text-green-700'>Accepted Answer</span>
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
                                                        <div className='text-xs text-gray-500'>{attachment.size}</div>
                                                    </div>
                                                </div>
                                                <Button
                                                    variant='ghost'
                                                    size='sm'
                                                    className='p-1 h-6 w-6 flex-shrink-0'
                                                    onClick={() => {
                                                        if (attachment.url) {
                                                            const link = document.createElement('a');
                                                            link.href = attachment.url;
                                                            link.download = attachment.name;
                                                            link.target = '_blank';
                                                            document.body.appendChild(link);
                                                            link.click();
                                                            document.body.removeChild(link);
                                                        }
                                                    }}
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
                            <div className='flex items-center space-x-4 text-sm text-gray-500'>
                                <div className='flex items-center space-x-1'>
                                    <Clock className='h-4 w-4' />
                                    <span>{answer.timestamp}</span>
                                </div>
                                <Button
                                    variant='ghost'
                                    size='sm'
                                    onClick={() => toggleCommentForm(answer.id)}
                                    className='text-gray-500 hover:text-gray-700'
                                >
                                    <MessageCircle className='h-4 w-4 mr-1' />
                                    Comment
                                </Button>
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
                                    <div className='font-medium text-gray-900'>{answer.author.name}</div>
                                    <div className='text-gray-500'>{answer.author.role}</div>
                                </div>
                            </div>
                        </div>
                        {comments.filter((comment) => comment.answerId === answer.id).length > 0 && (
                            <div className='mt-4 pt-4 border-t border-gray-200'>
                                <div className='space-y-3'>
                                    {comments
                                        .filter((comment) => comment.answerId === answer.id)
                                        .map((comment) => (
                                            <div
                                                key={comment.id}
                                                className='flex items-start space-x-3 bg-gray-50 p-3 rounded-lg'
                                            >
                                                <Avatar className='h-6 w-6 flex-shrink-0'>
                                                    <AvatarImage
                                                        src={comment.author.avatar || '/placeholder.svg'}
                                                        alt={comment.author.name}
                                                    />
                                                    <AvatarFallback className='text-xs'>
                                                        {comment.author.name
                                                            .split(' ')
                                                            .map((n) => n[0])
                                                            .join('')}
                                                    </AvatarFallback>
                                                </Avatar>
                                                <div className='flex-1 min-w-0'>
                                                    <div className='text-sm'>
                                                        <span className='font-medium text-gray-900'>
                                                            {comment.author.name}
                                                        </span>
                                                        <span className='text-gray-500 ml-2'>{comment.timestamp}</span>
                                                    </div>
                                                    <div className='text-sm text-gray-700 mt-1'>
                                                        {comment.content.split(/(@\w+)/g).map((part, index) =>
                                                            part.startsWith('@') ? (
                                                                <span
                                                                    key={index}
                                                                    className='bg-blue-100 text-blue-700 px-1 rounded'
                                                                >
                                                                    {part}
                                                                </span>
                                                            ) : (
                                                                part
                                                            )
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                </div>
                            </div>
                        )}

                        {showCommentForm[answer.id] && (
                            <div className='mt-4 pt-4 border-t border-gray-200'>
                                <div className='space-y-3'>
                                    <MentionInput
                                        value={commentInputs[answer.id] || ''}
                                        onChange={(value) => handleCommentInputChange(answer.id, value)}
                                        placeholder='Write a comment... Use @username to mention someone'
                                        minHeight='min-h-[60px]'
                                    />
                                    <div className='flex items-center justify-end space-x-2'>
                                        <Button variant='ghost' size='sm' onClick={() => toggleCommentForm(answer.id)}>
                                            Cancel
                                        </Button>
                                        <Button
                                            size='sm'
                                            onClick={() => handleCommentSubmit(answer.id)}
                                            disabled={!commentInputs[answer.id]?.trim()}
                                            className='bg-blue-600 hover:bg-blue-700'
                                        >
                                            <Send className='h-3 w-3 mr-1' />
                                            Comment
                                        </Button>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
});

AnswerCard.displayName = 'AnswerCard';

export default AnswerCard;
