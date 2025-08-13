'use client';

import type React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, Plus, X, Upload, FileText, ImageIcon, Paperclip, Ban, Loader2 } from 'lucide-react';
import { useState } from 'react';
import Link from 'next/link';
import { RichTextEditor } from '@/components/rich-text-editor';
import { useAuth } from '@clerk/nextjs';
import axios from 'axios';
import { Toaster } from '@/components/ui/sonner';
import { toast } from 'sonner';

export default function AskQuestionPage() {
    const { isSignedIn, getToken } = useAuth();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [tagInput, setTagInput] = useState('');
    const [tags, setTags] = useState<string[]>([]);
    const [attachments, setAttachments] = useState<File[]>([]);
    const [postType, setPostType] = useState<'question' | 'discussion' | 'announcement'>('question');
    const [isLoading, setIsLoading] = useState(false);

    const addTag = () => {
        if (tagInput.trim() && !tags.includes(tagInput.trim()) && tags.length < 5) {
            setTags([...tags, tagInput.trim()]);
            setTagInput('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            addTag();
        }
    };

    const getFileIcon = (file: File) => {
        if (file.type.startsWith('image/')) return ImageIcon;
        if (file.type === 'application/pdf') return FileText;
        if (file.type.includes('document') || file.type.includes('word')) return FileText;
        if (file.type.includes('spreadsheet') || file.type.includes('excel')) return FileText;
        if (file.type.includes('text') || file.name.endsWith('.txt')) return FileText;
        return Paperclip;
    };

    const createPreviewUrl = (file: File) => {
        return URL.createObjectURL(file);
    };

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files || []);
        setAttachments([...attachments, ...files]);
    };

    const removeAttachment = (index: number) => {
        setAttachments(attachments.filter((_, i) => i !== index));
    };

    const formatFileSize = (bytes: number) => {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
    };

    const clearForm = () => {
        setTitle('');
        setContent('');
        setPostType('question');
        setTagInput('');
        setTags([]);
        setAttachments([]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        let formData = new FormData();
        formData.append('title', title);
        formData.append('content', content);
        tags.forEach((tag) => formData.append('tags', tag));
        attachments.forEach((file) => formData.append('attachments', file));

        try {
            const token = await getToken();

            const { data } = await axios.post(`http://localhost:3001/posts`, formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data',
                },
            });

            setIsLoading(false);
            toast.success('Your question has been posted successfully!');
            clearForm();
        } catch (err) {
            console.error('Upload failed:', err);
            setIsLoading(false);
            toast.error('Failed to post your question. Please try again later.');
        }
    };

    if (!isSignedIn) {
        return (
            <div className='min-h-screen bg-gray-50'>
                <div className='flex items-center justify-center min-h-[calc(100vh-4rem)] px-4'>
                    <div className='max-w-md w-full text-center'>
                        <div className='mb-8'>
                            <div className='w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6'>
                                <Ban />
                            </div>
                            <h1 className='text-3xl font-bold text-gray-900 mb-3'>Access Denied</h1>
                            <p className='text-gray-600 text-lg mb-2'>Authentication Required</p>
                            <p className='text-gray-500'>You must be signed in to ask questions.</p>
                        </div>

                        <div className='pt-6 border-t border-gray-200'>
                            <Link
                                href='/'
                                className='text-[var(--primary-color)] hover:text-[var(--primary-color-hover)] text-sm'
                            >
                                ← Return to Questions Feed
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                {/* Back Navigation */}
                <div className='mb-6'>
                    <Link
                        href='/'
                        className='flex items-center text-[var(--primary-color)] hover:text-[var(--primary-color-hover)]'
                    >
                        <ArrowLeft className='h-4 w-4 mr-2' />
                        Back to Questions
                    </Link>
                </div>

                {/* Page Header */}
                <div className='mb-8'>
                    <h1 className='text-3xl font-bold text-gray-900'>Ask a Question</h1>
                    <p className='text-gray-600 mt-2'>Get help from your team by asking a clear, detailed question</p>
                </div>

                {/* Question Form */}
                <form onSubmit={handleSubmit} className='space-y-6'>
                    {/* Post Type Selection */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-lg'>Post Type</CardTitle>
                            <p className='text-sm text-gray-600'>Select the type of post you want to create</p>
                        </CardHeader>
                        <CardContent>
                            <div className='flex gap-4'>
                                <Button
                                    type='button'
                                    onClick={() => setPostType('question')}
                                    className={
                                        postType === 'question'
                                            ? 'bg-[var(--primary-color)] text-white hover:bg-[--primary-color-hover]'
                                            : 'bg-gray-100 text-gray-900 hover:bg-[--primary-color-hover]'
                                    }
                                >
                                    Question
                                </Button>
                                <Button
                                    type='button'
                                    onClick={() => setPostType('discussion')}
                                    className={
                                        postType === 'discussion'
                                            ? 'bg-[var(--primary-color)] text-white hover:bg-[--primary-color-hover]'
                                            : 'bg-gray-100 text-gray-900 hover:bg-[--primary-color-hover]'
                                    }
                                >
                                    Discussion
                                </Button>
                                <Button
                                    type='button'
                                    onClick={() => setPostType('announcement')}
                                    className={
                                        postType === 'announcement'
                                            ? 'bg-[var(--primary-color)] text-white hover:bg-[--primary-color-hover]'
                                            : 'bg-gray-100 text-gray-900 hover:bg-[--primary-color-hover]'
                                    }
                                >
                                    Announcement
                                </Button>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Title */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-lg'>Question Title</CardTitle>
                            <p className='text-sm text-gray-600'>
                                Be specific and imagine you're asking a question to another person
                            </p>
                        </CardHeader>
                        <CardContent>
                            <Input
                                placeholder='e.g. How do I configure SSL certificates for staging environment?'
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className='text-lg'
                                required
                            />
                        </CardContent>
                    </Card>

                    {/* Content */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-lg'>Question Details</CardTitle>
                            <p className='text-sm text-gray-600'>
                                Include all the information someone would need to answer your question. Use the formatting
                                tools to make your question clear and easy to read.
                            </p>
                        </CardHeader>
                        <CardContent>
                            <RichTextEditor value={content} onChange={(value) => setContent(value)} />
                        </CardContent>
                    </Card>

                    {/* Tags */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-lg'>Tags</CardTitle>
                            <p className='text-sm text-gray-600'>
                                Add up to 5 tags to help others find and answer your question
                            </p>
                        </CardHeader>
                        <CardContent>
                            <div className='space-y-4'>
                                <div className='flex gap-2'>
                                    <Input
                                        placeholder='e.g. react, javascript, css'
                                        value={tagInput}
                                        onChange={(e) => setTagInput(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        disabled={tags.length >= 5}
                                    />
                                    <Button
                                        type='button'
                                        onClick={addTag}
                                        disabled={!tagInput.trim() || tags.length >= 5}
                                        variant='outline'
                                    >
                                        <Plus className='h-4 w-4' />
                                    </Button>
                                </div>
                                {tags.length > 0 && (
                                    <div className='flex flex-wrap gap-2'>
                                        {tags.map((tag) => (
                                            <Badge key={tag} variant='secondary' className='text-sm'>
                                                {tag}
                                                <button
                                                    type='button'
                                                    onClick={() => removeTag(tag)}
                                                    className='ml-2 hover:text-red-600'
                                                >
                                                    <X className='h-3 w-3' />
                                                </button>
                                            </Badge>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Attachments */}
                    <Card>
                        <CardHeader>
                            <CardTitle className='text-lg'>Attachments</CardTitle>
                            <p className='text-sm text-gray-600'>
                                Upload images, documents, and code files to help explain your question
                            </p>
                        </CardHeader>
                        <CardContent>
                            <div className='space-y-4'>
                                <div className='border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-gray-400 transition-colors'>
                                    <input
                                        type='file'
                                        multiple
                                        onChange={handleFileUpload}
                                        className='hidden'
                                        id='file-upload'
                                        accept='image/*,.pdf,.doc,.docx,.txt,.js,.jsx,.ts,.tsx,.css,.html,.json,.xml,.sql,.py,.java,.cpp,.c,.php,.rb,.go,.rs,.swift,.kt,.scala,.sh,.yml,.yaml,.md'
                                    />
                                    <label htmlFor='file-upload' className='cursor-pointer'>
                                        <Upload className='h-8 w-8 text-gray-400 mx-auto mb-2' />
                                        <p className='text-gray-600'>
                                            <span className='text-blue-600 hover:text-blue-700 font-medium'>
                                                Click to upload
                                            </span>{' '}
                                            or drag and drop
                                        </p>
                                        <p className='text-sm text-gray-500 mt-1'>
                                            Images, documents, and code files up to 10MB each
                                        </p>
                                    </label>
                                </div>

                                {attachments.length > 0 && (
                                    <div className='space-y-4'>
                                        <h4 className='font-medium text-gray-900 flex items-center gap-2'>
                                            <Paperclip className='h-4 w-4' />
                                            Attached Files ({attachments.length})
                                        </h4>
                                        <div className='grid gap-4'>
                                            {attachments.map((file, index) => {
                                                const FileIcon = getFileIcon(file);
                                                const isImage = file.type.startsWith('image/');

                                                return (
                                                    <div key={index} className='border rounded-lg overflow-hidden bg-white'>
                                                        {isImage ? (
                                                            // Image preview with thumbnail
                                                            <div className='flex gap-4 p-4'>
                                                                <div className='flex-shrink-0'>
                                                                    <img
                                                                        src={createPreviewUrl(file) || '/placeholder.svg'}
                                                                        alt={file.name}
                                                                        className='w-20 h-20 object-cover rounded-lg border'
                                                                    />
                                                                </div>
                                                                <div className='flex-1 min-w-0'>
                                                                    <div className='flex items-start justify-between'>
                                                                        <div>
                                                                            <p className='font-medium text-gray-900 text-sm truncate'>
                                                                                {file.name}
                                                                            </p>
                                                                            <p className='text-xs text-gray-500 mt-1'>
                                                                                {formatFileSize(file.size)}
                                                                            </p>
                                                                            <div className='flex items-center gap-1 mt-2'>
                                                                                <ImageIcon className='h-3 w-3 text-green-600' />
                                                                                <span className='text-xs text-green-600 font-medium'>
                                                                                    Image Preview
                                                                                </span>
                                                                            </div>
                                                                        </div>
                                                                        <Button
                                                                            type='button'
                                                                            variant='ghost'
                                                                            size='sm'
                                                                            onClick={() => removeAttachment(index)}
                                                                            className='text-red-600 hover:text-red-700 hover:bg-red-50 flex-shrink-0'
                                                                        >
                                                                            <X className='h-4 w-4' />
                                                                        </Button>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        ) : (
                                                            // File preview with icon
                                                            <div className='flex items-center gap-4 p-4'>
                                                                <div className='flex-shrink-0 w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center'>
                                                                    <FileIcon className='h-6 w-6 text-gray-600' />
                                                                </div>
                                                                <div className='flex-1 min-w-0'>
                                                                    <p className='font-medium text-gray-900 text-sm truncate'>
                                                                        {file.name}
                                                                    </p>
                                                                    <p className='text-xs text-gray-500 mt-1'>
                                                                        {formatFileSize(file.size)}
                                                                    </p>
                                                                    <div className='flex items-center gap-1 mt-2'>
                                                                        <FileText className='h-3 w-3 text-blue-600' />
                                                                        <span className='text-xs text-blue-600 font-medium'>
                                                                            {file.type.includes('pdf')
                                                                                ? 'PDF Document'
                                                                                : file.type.includes('document') ||
                                                                                  file.type.includes('word')
                                                                                ? 'Word Document'
                                                                                : file.type.includes('text')
                                                                                ? 'Text File'
                                                                                : 'Document'}
                                                                        </span>
                                                                    </div>
                                                                </div>
                                                                <Button
                                                                    type='button'
                                                                    variant='ghost'
                                                                    size='sm'
                                                                    onClick={() => removeAttachment(index)}
                                                                    className='text-red-600 hover:text-red-700 hover:bg-red-50 flex-shrink-0'
                                                                >
                                                                    <X className='h-4 w-4' />
                                                                </Button>
                                                            </div>
                                                        )}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </CardContent>
                    </Card>

                    {/* Submit Actions */}

                    <div className='flex justify-between items-center pt-6'>
                        <Link href='/'>
                            <Button type='button' variant='outline' disabled={isLoading}>
                                Cancel
                            </Button>
                        </Link>
                        <Button
                            type='submit'
                            className='bg-[var(--primary-color)] hover:bg-[var(--primary-color-hover)] text-white'
                            disabled={!title.trim() || !content.trim() || isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                                    Posting...
                                </>
                            ) : (
                                'Post Question'
                            )}
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}
