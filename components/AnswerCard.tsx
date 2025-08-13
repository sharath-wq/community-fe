'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ChevronUp, ChevronDown, Clock, CheckCircle2, FileText, Download } from 'lucide-react';
import { useCallback, useMemo, memo } from 'react';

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
                                    <AvatarFallback>{authorInitials}</AvatarFallback>
                                </Avatar>
                                <div className='text-sm'>
                                    <div className='font-medium text-gray-900'>{answer.author.name}</div>
                                    <div className='text-gray-500'>{answer.author.role}</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
});

AnswerCard.displayName = 'AnswerCard';

export default AnswerCard;
