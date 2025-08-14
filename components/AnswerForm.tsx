'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Send } from 'lucide-react';
import { useState, useCallback } from 'react';
import MentionInput from './MentionInput';

interface AnswerFormProps {
    onSubmit?: (content: string) => void;
    onAddAttachment?: () => void;
    placeholder?: string;
    submitButtonText?: string;
    isSubmitting?: boolean;
}

const AnswerForm = ({
    onSubmit,
    onAddAttachment,
    placeholder = 'Write your answer here... Be specific and provide helpful details.',
    submitButtonText = 'Post Answer',
    isSubmitting = false,
}: AnswerFormProps) => {
    const [content, setContent] = useState('');
    const [answerContent, setAnswerContent] = useState('');

    const handleAnswerSubmit = () => {
        if (!answerContent.trim()) return;

        console.log('Submitting answer:', answerContent);

        setAnswerContent('');
    };

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                handleAnswerSubmit();
            }
        },
        [handleAnswerSubmit]
    );

    return (
        <Card>
            <CardContent className='p-6'>
                <h3 className='text-lg font-semibold text-gray-900 mb-4'>Your Answer</h3>
                <div className='space-y-4'>
                    <MentionInput
                        value={answerContent}
                        onChange={setAnswerContent}
                        placeholder='Write your answer here... Be specific and provide helpful details. Use @username to mention someone'
                        minHeight='min-h-[120px]'
                    />

                    {/* Attachment Section */}
                    <div className='flex items-center justify-between'>
                        <Button variant='outline' size='sm' onClick={onAddAttachment} disabled={isSubmitting}>
                            <Plus className='h-4 w-4 mr-2' />
                            Add Attachment
                        </Button>
                        <Button
                            className='bg-[var(--primary-color)] hover:bg-[var(--primary-color-hover)] text-white'
                            onClick={handleAnswerSubmit}
                            disabled={!answerContent.trim()}
                        >
                            <Send className='h-4 w-4 mr-2' />
                            {isSubmitting ? 'Posting...' : submitButtonText}
                        </Button>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

export default AnswerForm;
