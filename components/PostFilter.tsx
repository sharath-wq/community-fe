'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Filter, X, Search, Calendar, Tag, MessageSquare, Users } from 'lucide-react';
import { useState } from 'react';

interface FilterOptions {
    postType: string;
    answerStatus: string;
    dateRange: string;
    tags: string[];
    searchQuery: string;
    author?: string;
}

interface PostFilterProps {
    showAuthorFilter?: boolean;
    className?: string;
}

export default function PostFilter({ showAuthorFilter = true, className = '' }: PostFilterProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [filters, setFilters] = useState<FilterOptions>({
        postType: 'all',
        answerStatus: 'all',
        dateRange: 'all',
        tags: [],
        searchQuery: '',
        author: '',
    });

    const [tagInput, setTagInput] = useState('');

    const updateFilters = (newFilters: Partial<FilterOptions>) => {
        const updatedFilters = { ...filters, ...newFilters };
        setFilters(updatedFilters);
    };

    const addTag = (tag: string) => {
        if (tag.trim() && !filters.tags.includes(tag.trim().toLowerCase())) {
            const newTags = [...filters.tags, tag.trim().toLowerCase()];
            updateFilters({ tags: newTags });
        }
        setTagInput('');
    };

    const removeTag = (tagToRemove: string) => {
        const newTags = filters.tags.filter((tag) => tag !== tagToRemove);
        updateFilters({ tags: newTags });
    };

    const clearFilters = () => {
        const clearedFilters: FilterOptions = {
            postType: 'all',
            answerStatus: 'all',
            dateRange: 'all',
            tags: [],
            searchQuery: '',
            author: '',
        };
        setFilters(clearedFilters);
        setTagInput('');
    };

    const hasActiveFilters =
        filters.postType !== 'all' ||
        filters.answerStatus !== 'all' ||
        filters.dateRange !== 'all' ||
        filters.tags.length > 0 ||
        filters.searchQuery.trim() !== '' ||
        (showAuthorFilter && filters.author?.trim() !== '');

    return (
        <div className={className}>
            <Popover open={isOpen} onOpenChange={setIsOpen}>
                <PopoverTrigger asChild>
                    <Button variant='outline' size='sm' className='relative bg-transparent'>
                        <Filter className='h-4 w-4 mr-2' />
                        Filter
                        {hasActiveFilters && (
                            <Badge className='ml-2 h-5 w-5 p-0 bg-blue-600 text-white text-xs flex items-center justify-center'>
                                {filters.tags.length +
                                    (filters.postType !== 'all' ? 1 : 0) +
                                    (filters.answerStatus !== 'all' ? 1 : 0) +
                                    (filters.dateRange !== 'all' ? 1 : 0) +
                                    (filters.searchQuery.trim() !== '' ? 1 : 0) +
                                    (showAuthorFilter && filters.author?.trim() !== '' ? 1 : 0)}
                            </Badge>
                        )}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className='w-80 p-0' align='end'>
                    <Card className='border-0 shadow-lg'>
                        <CardContent className='p-6'>
                            <div className='flex items-center justify-between mb-4'>
                                <h3 className='text-lg font-semibold text-gray-900'>Filter Posts</h3>
                                {hasActiveFilters && (
                                    <Button
                                        variant='ghost'
                                        size='sm'
                                        onClick={clearFilters}
                                        className='text-gray-500 hover:text-gray-700'
                                    >
                                        Clear All
                                    </Button>
                                )}
                            </div>

                            <div className='space-y-4'>
                                {/* Search Query */}
                                <div className='space-y-2'>
                                    <Label className='text-sm font-medium text-gray-700 flex items-center gap-2'>
                                        <Search className='h-4 w-4' />
                                        Search Content
                                    </Label>
                                    <Input
                                        placeholder='Search in titles and content...'
                                        value={filters.searchQuery}
                                        onChange={(e) => updateFilters({ searchQuery: e.target.value })}
                                        className='text-sm'
                                    />
                                </div>

                                {/* Post Type Filter */}
                                <div className='space-y-2'>
                                    <Label className='text-sm font-medium text-gray-700 flex items-center gap-2'>
                                        <MessageSquare className='h-4 w-4' />
                                        Post Type
                                    </Label>
                                    <Select
                                        value={filters.postType}
                                        onValueChange={(value) => updateFilters({ postType: value })}
                                    >
                                        <SelectTrigger className='text-sm'>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value='all'>All Types</SelectItem>
                                            <SelectItem value='question'>Questions</SelectItem>
                                            <SelectItem value='discussion'>Discussions</SelectItem>
                                            <SelectItem value='announcement'>Announcements</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Answer Status Filter */}
                                <div className='space-y-2'>
                                    <Label className='text-sm font-medium text-gray-700'>Answer Status</Label>
                                    <Select
                                        value={filters.answerStatus}
                                        onValueChange={(value) => updateFilters({ answerStatus: value })}
                                    >
                                        <SelectTrigger className='text-sm'>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value='all'>All Posts</SelectItem>
                                            <SelectItem value='answered'>Answered</SelectItem>
                                            <SelectItem value='unanswered'>Unanswered</SelectItem>
                                            <SelectItem value='accepted'>Has Accepted Answer</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Date Range Filter */}
                                <div className='space-y-2'>
                                    <Label className='text-sm font-medium text-gray-700 flex items-center gap-2'>
                                        <Calendar className='h-4 w-4' />
                                        Date Range
                                    </Label>
                                    <Select
                                        value={filters.dateRange}
                                        onValueChange={(value) => updateFilters({ dateRange: value })}
                                    >
                                        <SelectTrigger className='text-sm'>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value='all'>All Time</SelectItem>
                                            <SelectItem value='today'>Today</SelectItem>
                                            <SelectItem value='week'>This Week</SelectItem>
                                            <SelectItem value='month'>This Month</SelectItem>
                                            <SelectItem value='quarter'>Last 3 Months</SelectItem>
                                            <SelectItem value='year'>This Year</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>

                                {/* Author Filter (only show on main feed) */}
                                {showAuthorFilter && (
                                    <div className='space-y-2'>
                                        <Label className='text-sm font-medium text-gray-700 flex items-center gap-2'>
                                            <Users className='h-4 w-4' />
                                            Author
                                        </Label>
                                        <Input
                                            placeholder='Filter by author name...'
                                            value={filters.author || ''}
                                            onChange={(e) => updateFilters({ author: e.target.value })}
                                            className='text-sm'
                                        />
                                    </div>
                                )}

                                {/* Tags Filter */}
                                <div className='space-y-2'>
                                    <Label className='text-sm font-medium text-gray-700 flex items-center gap-2'>
                                        <Tag className='h-4 w-4' />
                                        Tags
                                    </Label>
                                    <div className='flex gap-2'>
                                        <Input
                                            placeholder='Add tag...'
                                            value={tagInput}
                                            onChange={(e) => setTagInput(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') {
                                                    e.preventDefault();
                                                    addTag(tagInput);
                                                }
                                            }}
                                            className='text-sm flex-1'
                                        />
                                        <Button
                                            size='sm'
                                            onClick={() => addTag(tagInput)}
                                            disabled={!tagInput.trim()}
                                            className='px-3'
                                        >
                                            Add
                                        </Button>
                                    </div>

                                    {/* Selected Tags */}
                                    {filters.tags.length > 0 && (
                                        <div className='flex flex-wrap gap-2 mt-2'>
                                            {filters.tags.map((tag) => (
                                                <Badge
                                                    key={tag}
                                                    variant='secondary'
                                                    className='text-xs flex items-center gap-1 pr-1'
                                                >
                                                    {tag}
                                                    <Button
                                                        variant='ghost'
                                                        size='sm'
                                                        className='h-4 w-4 p-0 hover:bg-gray-300'
                                                        onClick={() => removeTag(tag)}
                                                    >
                                                        <X className='h-3 w-3' />
                                                    </Button>
                                                </Badge>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Apply/Close Buttons */}
                            <div className='flex justify-end gap-2 mt-6 pt-4 border-t'>
                                <Button variant='outline' size='sm' onClick={() => setIsOpen(false)}>
                                    Close
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </PopoverContent>
            </Popover>
        </div>
    );
}
