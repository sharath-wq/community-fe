'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Send } from 'lucide-react';
import { useState, useCallback } from 'react';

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

    const handleSubmit = useCallback(() => {
        if (content.trim() && onSubmit) {
            onSubmit(content.trim());
            setContent(''); // Clear form after submission
        }
    }, [content, onSubmit]);

    const handleKeyDown = useCallback(
        (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                handleSubmit();
            }
        },
        [handleSubmit]
    );

    return (
        <Card>
            <CardContent className='p-6'>
                <h3 className='text-lg font-semibold text-gray-900 mb-4'>Your Answer</h3>
                <div className='space-y-4'>
                    <Textarea
                        value={content}
                        onChange={(e) => setContent(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder={placeholder}
                        className='min-h-[120px] resize-none'
                        disabled={isSubmitting}
                    />

                    {/* Attachment Section */}
                    <div className='flex items-center justify-between'>
                        <Button variant='outline' size='sm' onClick={onAddAttachment} disabled={isSubmitting}>
                            <Plus className='h-4 w-4 mr-2' />
                            Add Attachment
                        </Button>
                        <Button
                            className='bg-[var(--primary-color)] hover:bg-[var(--primary-color-hover)] text-white'
                            onClick={handleSubmit}
                            disabled={!content.trim() || isSubmitting}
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
