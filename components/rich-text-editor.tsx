'use client';

import type React from 'react';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Bold, Italic, Underline, List, ListOrdered, Link, Code, Quote, Undo, Redo } from 'lucide-react';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const [isActive, setIsActive] = useState({
        bold: false,
        italic: false,
        underline: false,
    });

    // Initialize content only once
    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== value) {
            // Save current cursor position
            const selection = window.getSelection();
            const range = selection?.rangeCount ? selection.getRangeAt(0) : null;

            editorRef.current.innerHTML = value;

            // Restore cursor position if possible
            if (range && selection) {
                try {
                    selection.removeAllRanges();
                    selection.addRange(range);
                } catch (e) {
                    // If restoring position fails, place cursor at end
                    const newRange = document.createRange();
                    newRange.selectNodeContents(editorRef.current);
                    newRange.collapse(false);
                    selection.removeAllRanges();
                    selection.addRange(newRange);
                }
            }
        }
    }, [value]);

    const execCommand = (command: string, value?: string) => {
        document.execCommand(command, false, value);
        updateContent();
        updateActiveStates();
    };

    const updateContent = () => {
        if (editorRef.current) {
            const newContent = editorRef.current.innerHTML;
            if (newContent !== value) {
                onChange(newContent);
            }
        }
    };

    const updateActiveStates = () => {
        setIsActive({
            bold: document.queryCommandState('bold'),
            italic: document.queryCommandState('italic'),
            underline: document.queryCommandState('underline'),
        });
    };

    const handleInput = (e: React.FormEvent) => {
        // Prevent the default dangerouslySetInnerHTML update cycle
        e.preventDefault();
        updateContent();
        updateActiveStates();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        // Handle keyboard shortcuts
        if (e.ctrlKey || e.metaKey) {
            switch (e.key) {
                case 'b':
                    e.preventDefault();
                    execCommand('bold');
                    break;
                case 'i':
                    e.preventDefault();
                    execCommand('italic');
                    break;
                case 'u':
                    e.preventDefault();
                    execCommand('underline');
                    break;
                case 'z':
                    e.preventDefault();
                    if (e.shiftKey) {
                        execCommand('redo');
                    } else {
                        execCommand('undo');
                    }
                    break;
            }
        }
    };

    const insertLink = () => {
        const url = prompt('Enter URL:');
        if (url) {
            execCommand('createLink', url);
        }
    };

    return (
        <div className={`border rounded-lg ${className}`}>
            {/* Toolbar */}
            <div className='flex items-center gap-1 p-2 border-b bg-gray-50 rounded-t-lg flex-wrap'>
                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('bold')}
                    className={`h-8 w-8 p-0 ${isActive.bold ? 'bg-gray-200' : ''}`}
                >
                    <Bold className='h-4 w-4' />
                </Button>

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('italic')}
                    className={`h-8 w-8 p-0 ${isActive.italic ? 'bg-gray-200' : ''}`}
                >
                    <Italic className='h-4 w-4' />
                </Button>

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('underline')}
                    className={`h-8 w-8 p-0 ${isActive.underline ? 'bg-gray-200' : ''}`}
                >
                    <Underline className='h-4 w-4' />
                </Button>

                <div className='w-px h-6 bg-gray-300 mx-1' />

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('insertUnorderedList')}
                    className='h-8 w-8 p-0'
                >
                    <List className='h-4 w-4' />
                </Button>

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('insertOrderedList')}
                    className='h-8 w-8 p-0'
                >
                    <ListOrdered className='h-4 w-4' />
                </Button>

                <div className='w-px h-6 bg-gray-300 mx-1' />

                <Button type='button' variant='ghost' size='sm' onClick={insertLink} className='h-8 w-8 p-0'>
                    <Link className='h-4 w-4' />
                </Button>

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('formatBlock', 'blockquote')}
                    className='h-8 w-8 p-0'
                >
                    <Quote className='h-4 w-4' />
                </Button>

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('formatBlock', 'pre')}
                    className='h-8 w-8 p-0'
                >
                    <Code className='h-4 w-4' />
                </Button>

                <div className='w-px h-6 bg-gray-300 mx-1' />

                <Button type='button' variant='ghost' size='sm' onClick={() => execCommand('undo')} className='h-8 w-8 p-0'>
                    <Undo className='h-4 w-4' />
                </Button>

                <Button type='button' variant='ghost' size='sm' onClick={() => execCommand('redo')} className='h-8 w-8 p-0'>
                    <Redo className='h-4 w-4' />
                </Button>
            </div>

            {/* Editor */}
            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                onKeyDown={handleKeyDown}
                onMouseUp={updateActiveStates}
                onKeyUp={updateActiveStates}
                className='min-h-[200px] p-4 focus:outline-none text-base leading-relaxed'
                style={{ wordBreak: 'break-word' }}
                data-placeholder={placeholder}
                suppressContentEditableWarning={true}
            />

            <style jsx>{`
                [contenteditable]:empty:before {
                    content: attr(data-placeholder);
                    color: #9ca3af;
                    pointer-events: none;
                }

                [contenteditable] blockquote {
                    border-left: 4px solid #e5e7eb;
                    padding-left: 1rem;
                    margin: 1rem 0;
                    color: #6b7280;
                    font-style: italic;
                }

                [contenteditable] pre {
                    background-color: #f3f4f6;
                    padding: 1rem;
                    border-radius: 0.375rem;
                    font-family: 'Courier New', monospace;
                    font-size: 0.875rem;
                    overflow-x: auto;
                    margin: 1rem 0;
                }

                [contenteditable] ul,
                [contenteditable] ol {
                    padding-left: 2rem;
                    margin: 1rem 0;
                }

                [contenteditable] li {
                    margin: 0.25rem 0;
                }

                [contenteditable] a {
                    color: #2563eb;
                    text-decoration: underline;
                }

                [contenteditable] a:hover {
                    color: #1d4ed8;
                }
            `}</style>
        </div>
    );
}
