'use client';

import type React from 'react';

import { useState, useRef } from 'react';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';

// Sample users for mentions
const users = [
    { id: 1, username: 'sarah.chen', name: 'Sarah Chen', avatar: '/professional-woman-diverse.png' },
    { id: 2, username: 'mike.rodriguez', name: 'Mike Rodriguez', avatar: '/professional-man.png' },
    { id: 3, username: 'alex.thompson', name: 'Alex Thompson', avatar: '/professional-person.png' },
    { id: 4, username: 'jessica.park', name: 'Jessica Park', avatar: '/professional-woman-developer.png' },
    { id: 5, username: 'david.kim', name: 'David Kim', avatar: '/professional-man-developer.png' },
];

interface MentionInputProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    minHeight?: string;
}

export default function MentionInput({
    value,
    onChange,
    placeholder = 'Write a comment...',
    className = '',
    minHeight = 'min-h-[80px]',
}: MentionInputProps) {
    const [showSuggestions, setShowSuggestions] = useState(false);
    const [suggestions, setSuggestions] = useState<typeof users>([]);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const [mentionQuery, setMentionQuery] = useState('');
    const [cursorPosition, setCursorPosition] = useState(0);
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const newValue = e.target.value;
        const cursorPos = e.target.selectionStart || 0;

        onChange(newValue);
        setCursorPosition(cursorPos);

        // Check for @ mention
        const textBeforeCursor = newValue.slice(0, cursorPos);
        const mentionMatch = textBeforeCursor.match(/@(\w*)$/);

        if (mentionMatch) {
            const query = mentionMatch[1].toLowerCase();
            setMentionQuery(query);

            // Filter users based on query
            const filteredUsers = users.filter(
                (user) => user.username.toLowerCase().includes(query) || user.name.toLowerCase().includes(query)
            );

            setSuggestions(filteredUsers);
            setShowSuggestions(filteredUsers.length > 0);
            setSelectedIndex(0);
        } else {
            setShowSuggestions(false);
            setSuggestions([]);
            setMentionQuery('');
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (!showSuggestions) return;

        switch (e.key) {
            case 'ArrowDown':
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % suggestions.length);
                break;
            case 'ArrowUp':
                e.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
                break;
            case 'Enter':
            case 'Tab':
                e.preventDefault();
                if (suggestions[selectedIndex]) {
                    insertMention(suggestions[selectedIndex]);
                }
                break;
            case 'Escape':
                setShowSuggestions(false);
                break;
        }
    };

    const insertMention = (user: (typeof users)[0]) => {
        const textBeforeCursor = value.slice(0, cursorPosition);
        const textAfterCursor = value.slice(cursorPosition);

        // Find the @ symbol position
        const mentionStart = textBeforeCursor.lastIndexOf('@');
        const newText = textBeforeCursor.slice(0, mentionStart) + `@${user.username} ` + textAfterCursor;

        onChange(newText);
        setShowSuggestions(false);

        // Set cursor position after the mention
        setTimeout(() => {
            if (textareaRef.current) {
                const newCursorPos = mentionStart + user.username.length + 2;
                textareaRef.current.setSelectionRange(newCursorPos, newCursorPos);
                textareaRef.current.focus();
            }
        }, 0);
    };

    const renderTextWithMentions = (text: string) => {
        const mentionRegex = /@(\w+)/g;
        const parts = text.split(mentionRegex);

        return parts.map((part, index) => {
            if (index % 2 === 1) {
                // This is a username (odd indices after split)
                return (
                    <span key={index} className='bg-blue-100 text-blue-700 px-1 rounded'>
                        @{part}
                    </span>
                );
            }
            return part;
        });
    };

    return (
        <div className='relative'>
            <Textarea
                ref={textareaRef}
                value={value}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className={`${minHeight} resize-none ${className}`}
            />

            {showSuggestions && (
                <Card className='absolute z-50 mt-1 w-full max-w-sm bg-white border shadow-lg'>
                    <div className='p-2'>
                        <div className='text-xs text-gray-500 mb-2 px-2'>Mention someone</div>
                        <div className='max-h-48 overflow-y-auto'>
                            {suggestions.map((user, index) => (
                                <div
                                    key={user.id}
                                    className={`flex items-center space-x-3 p-2 rounded cursor-pointer transition-colors ${
                                        index === selectedIndex ? 'bg-blue-50 border border-blue-200' : 'hover:bg-gray-50'
                                    }`}
                                    onClick={() => insertMention(user)}
                                >
                                    <Avatar className='h-6 w-6'>
                                        <AvatarImage src={user.avatar || '/placeholder.svg'} alt={user.name} />
                                        <AvatarFallback className='text-xs'>
                                            {user.name
                                                .split(' ')
                                                .map((n) => n[0])
                                                .join('')}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div className='flex-1 min-w-0'>
                                        <div className='text-sm font-medium text-gray-900 truncate'>{user.name}</div>
                                        <div className='text-xs text-gray-500 truncate'>@{user.username}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            )}

            {value && (
                <div className='mt-2 p-2 bg-gray-50 rounded text-sm text-gray-700 border'>
                    <div className='text-xs text-gray-500 mb-1'>Preview:</div>
                    <div>{renderTextWithMentions(value)}</div>
                </div>
            )}
        </div>
    );
}
