'use client';

import type React from 'react';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
    Bold,
    Italic,
    Underline,
    List,
    ListOrdered,
    Link,
    Code,
    Quote,
    Undo,
    Redo,
    Strikethrough,
    AlignLeft,
    AlignCenter,
    AlignRight,
    AlignJustify,
    Palette,
    Type,
    Minus,
    Plus,
    Image,
    Table,
    Superscript,
    Subscript,
    IndentIncrease,
    IndentDecrease,
    MoreHorizontal,
    Copy,
    ClipboardPaste,
    Search,
    Eye,
    EyeOff,
    Highlighter,
    Hash,
    Calendar,
    FileText,
    Save,
    Printer,
    RotateCcw,
    CheckSquare,
    ChevronDown,
    X,
} from 'lucide-react';

interface RichTextEditorProps {
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
}

export function RichTextEditor({ value, onChange, placeholder, className }: RichTextEditorProps) {
    const editorRef = useRef<HTMLDivElement>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isActive, setIsActive] = useState({
        bold: false,
        italic: false,
        underline: false,
        strikethrough: false,
    });
    const [fontSize, setFontSize] = useState(16);
    const [showColorPicker, setShowColorPicker] = useState(false);
    const [showBackgroundColorPicker, setShowBackgroundColorPicker] = useState(false);
    const [showMoreOptions, setShowMoreOptions] = useState(false);
    const [showFontFamily, setShowFontFamily] = useState(false);
    const [showHeadings, setShowHeadings] = useState(false);
    const [showFindReplace, setShowFindReplace] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [wordCount, setWordCount] = useState(0);
    const [charCount, setCharCount] = useState(0);
    const [findText, setFindText] = useState('');
    const [replaceText, setReplaceText] = useState('');
    const [currentFont, setCurrentFont] = useState('Arial');

    const colors = [
        '#000000',
        '#1a1a1a',
        '#333333',
        '#4d4d4d',
        '#666666',
        '#808080',
        '#999999',
        '#b3b3b3',
        '#cccccc',
        '#ffffff',
        '#ff0000',
        '#ff3300',
        '#ff6600',
        '#ff9900',
        '#ffcc00',
        '#ffff00',
        '#ccff00',
        '#99ff00',
        '#66ff00',
        '#33ff00',
        '#00ff00',
        '#00ff33',
        '#00ff66',
        '#00ff99',
        '#00ffcc',
        '#00ffff',
        '#00ccff',
        '#0099ff',
        '#0066ff',
        '#0033ff',
        '#0000ff',
        '#3300ff',
        '#6600ff',
        '#9900ff',
        '#cc00ff',
        '#ff00ff',
        '#ff00cc',
        '#ff0099',
        '#ff0066',
        '#ff0033',
        '#800000',
        '#804000',
        '#808000',
        '#408000',
        '#008000',
        '#008040',
        '#008080',
        '#004080',
        '#000080',
        '#400080',
        '#800080',
        '#800040',
        '#8b4513',
        '#2e8b57',
        '#4682b4',
        '#d2691e',
        '#20b2aa',
        '#9370db',
        '#dc143c',
        '#00ced1',
    ];

    const fontFamilies = [
        'Arial',
        'Helvetica',
        'Times New Roman',
        'Georgia',
        'Verdana',
        'Courier New',
        'Comic Sans MS',
        'Impact',
        'Trebuchet MS',
        'Palatino',
        'Garamond',
        'Bookman',
        'Avant Garde',
        'Tahoma',
        'Geneva',
        'Lucida Console',
    ];

    const specialSymbols = [
        '©',
        '®',
        '™',
        '°',
        '±',
        '×',
        '÷',
        '§',
        '¶',
        '†',
        '‡',
        '•',
        '…',
        '‰',
        '′',
        '″',
        'α',
        'β',
        'γ',
        'δ',
        'ε',
        'λ',
        'μ',
        'π',
        'σ',
        'Ω',
    ];

    // Initialize content and update counters
    useEffect(() => {
        if (editorRef.current && editorRef.current.innerHTML !== value) {
            const selection = window.getSelection();
            const range = selection?.rangeCount ? selection.getRangeAt(0) : null;

            editorRef.current.innerHTML = value;

            if (range && selection) {
                try {
                    selection.removeAllRanges();
                    selection.addRange(range);
                } catch {
                    const newRange = document.createRange();
                    newRange.selectNodeContents(editorRef.current);
                    newRange.collapse(false);
                    selection.removeAllRanges();
                    selection.addRange(newRange);
                }
            }
        }
        updateWordCount();
    }, [value]);

    // Close dropdowns when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (!event.target || !(event.target as Element).closest('.dropdown-container')) {
                setShowColorPicker(false);
                setShowBackgroundColorPicker(false);
                setShowFontFamily(false);
                setShowHeadings(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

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
        updateWordCount();
    };

    const updateActiveStates = () => {
        setIsActive({
            bold: document.queryCommandState('bold'),
            italic: document.queryCommandState('italic'),
            underline: document.queryCommandState('underline'),
            strikethrough: document.queryCommandState('strikeThrough'),
        });
    };

    const updateWordCount = () => {
        if (editorRef.current) {
            const text = editorRef.current.innerText || '';
            setCharCount(text.length);
            setWordCount(text.trim() === '' ? 0 : text.trim().split(/\s+/).length);
        }
    };

    const handleInput = (e: React.FormEvent) => {
        e.preventDefault();
        updateContent();
        updateActiveStates();
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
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
                case 'k':
                    e.preventDefault();
                    insertLink();
                    break;
                case 'z':
                    e.preventDefault();
                    if (e.shiftKey) {
                        execCommand('redo');
                    } else {
                        execCommand('undo');
                    }
                    break;
                case 'f':
                    e.preventDefault();
                    setShowFindReplace(!showFindReplace);
                    break;
                case 's':
                    e.preventDefault();
                    saveDocument();
                    break;
            }
        }
    };

    // Enhanced functions
    const insertLink = () => {
        const selection = window.getSelection();
        const selectedText = selection?.toString();
        const url = prompt('Enter URL:', 'https://');
        if (url) {
            if (selectedText) {
                execCommand('createLink', url);
            } else {
                const linkText = prompt('Enter link text:', url);
                if (linkText) {
                    execCommand('insertHTML', `<a href="${url}" target="_blank">${linkText}</a>`);
                }
            }
        }
    };

    const insertImage = () => {
        const url = prompt('Enter image URL:');
        if (url) {
            const alt = prompt('Enter alt text:', '');
            execCommand('insertHTML', `<img src="${url}" alt="${alt}" style="max-width: 100%; height: auto;" />`);
        }
    };

    const insertTable = () => {
        const rows = prompt('Number of rows:', '3');
        const cols = prompt('Number of columns:', '3');
        if (rows && cols) {
            const table = createTable(parseInt(rows), parseInt(cols));
            execCommand('insertHTML', table);
        }
    };

    const createTable = (rows: number, cols: number) => {
        let html =
            '<table border="1" style="border-collapse: collapse; width: 100%; margin: 1rem 0; border: 1px solid #ccc;">';
        for (let r = 0; r < rows; r++) {
            html += '<tr>';
            for (let c = 0; c < cols; c++) {
                html +=
                    '<td style="border: 1px solid #ccc; padding: 8px; min-width: 80px;">' +
                    (r === 0 ? `Header ${c + 1}` : `Cell ${r},${c + 1}`) +
                    '</td>';
            }
            html += '</tr>';
        }
        html += '</table>';
        return html;
    };

    const changeFontSize = (delta: number) => {
        const newSize = Math.max(8, Math.min(72, fontSize + delta));
        setFontSize(newSize);
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0 && !selection.getRangeAt(0).collapsed) {
            execCommand('fontSize', '7');
            const span = document.createElement('span');
            span.style.fontSize = `${newSize}px`;
            try {
                const range = selection.getRangeAt(0);
                span.appendChild(range.extractContents());
                range.insertNode(span);
                updateContent();
            } catch (e) {
                console.error('Font size change error:', e);
            }
        }
    };

    const applyColor = (color: string, isBackground = false) => {
        if (isBackground) {
            execCommand('hiliteColor', color);
            setShowBackgroundColorPicker(false);
        } else {
            execCommand('foreColor', color);
            setShowColorPicker(false);
        }
    };

    const applyFontFamily = (font: string) => {
        execCommand('fontName', font);
        setCurrentFont(font);
        setShowFontFamily(false);
    };

    const insertSymbol = (symbol: string) => {
        execCommand('insertText', symbol);
    };

    const insertDate = () => {
        const date = new Date().toLocaleDateString();
        execCommand('insertText', date);
    };

    const insertTime = () => {
        const time = new Date().toLocaleTimeString();
        execCommand('insertText', time);
    };

    const clearFormatting = () => {
        execCommand('removeFormat');
    };

    const selectAll = () => {
        execCommand('selectAll');
    };

    const findAndReplace = () => {
        if (!findText) return;

        if (editorRef.current) {
            const content = editorRef.current.innerHTML;
            if (replaceText !== undefined) {
                const newContent = content.replace(new RegExp(findText, 'gi'), replaceText);
                editorRef.current.innerHTML = newContent;
                updateContent();
            }
        }
    };

    const toggleFullscreen = () => {
        setIsFullscreen(!isFullscreen);
    };

    const saveDocument = () => {
        const content = editorRef.current?.innerHTML || '';
        const blob = new Blob([content], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'document.html';
        a.click();
        URL.revokeObjectURL(url);
    };

    const printDocument = () => {
        const content = editorRef.current?.innerHTML || '';
        const printWindow = window.open('', '_blank');
        if (printWindow) {
            printWindow.document.write(`
                <html>
                    <head><title>Print Document</title></head>
                    <body>${content}</body>
                </html>
            `);
            printWindow.document.close();
            printWindow.print();
        }
    };

    const copyFormatting = () => {
        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
            const range = selection.getRangeAt(0);
            const element = range.commonAncestorContainer.parentElement;
            if (element) {
                // Store formatting for later use
                sessionStorage.setItem('copiedFormat', element.style.cssText);
            }
        }
    };

    const pasteFormatting = () => {
        const format = sessionStorage.getItem('copiedFormat');
        if (format) {
            const selection = window.getSelection();
            if (selection && selection.rangeCount > 0) {
                const range = selection.getRangeAt(0);
                const span = document.createElement('span');
                span.style.cssText = format;
                try {
                    span.appendChild(range.extractContents());
                    range.insertNode(span);
                    updateContent();
                } catch (e) {
                    console.error('Paste formatting error:', e);
                }
            }
        }
    };

    const insertCheckbox = () => {
        execCommand('insertHTML', '<input type="checkbox" style="margin-right: 8px;" /> ');
    };

    const insertPageBreak = () => {
        execCommand(
            'insertHTML',
            '<div style="page-break-before: always; margin: 2rem 0; border-top: 2px dashed #ccc; text-align: center; padding: 1rem;">--- Page Break ---</div>'
        );
    };

    return (
        <div className={`border rounded-lg ${isFullscreen ? 'fixed inset-0 z-50 bg-white' : ''} ${className}`}>
            {/* Main Toolbar */}
            <div className='flex items-center gap-1 p-2 border-b bg-gray-50 rounded-t-lg flex-wrap'>
                {/* Headings Dropdown */}
                <div className='relative dropdown-container'>
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => setShowHeadings(!showHeadings)}
                        className='h-8 px-2 text-sm'
                    >
                        <Type className='h-4 w-4 mr-1' />
                        <ChevronDown className='h-3 w-3' />
                    </Button>
                    {showHeadings && (
                        <div className='absolute top-10 left-0 bg-white border rounded-lg shadow-lg p-1 z-20 min-w-[120px]'>
                            <button
                                onClick={() => {
                                    execCommand('formatBlock', 'p');
                                    setShowHeadings(false);
                                }}
                                className='w-full text-left px-3 py-2 hover:bg-gray-100 text-sm'
                            >
                                Normal
                            </button>
                            <button
                                onClick={() => {
                                    execCommand('formatBlock', 'h1');
                                    setShowHeadings(false);
                                }}
                                className='w-full text-left px-3 py-2 hover:bg-gray-100 text-xl font-bold'
                            >
                                Heading 1
                            </button>
                            <button
                                onClick={() => {
                                    execCommand('formatBlock', 'h2');
                                    setShowHeadings(false);
                                }}
                                className='w-full text-left px-3 py-2 hover:bg-gray-100 text-lg font-bold'
                            >
                                Heading 2
                            </button>
                            <button
                                onClick={() => {
                                    execCommand('formatBlock', 'h3');
                                    setShowHeadings(false);
                                }}
                                className='w-full text-left px-3 py-2 hover:bg-gray-100 text-base font-bold'
                            >
                                Heading 3
                            </button>
                            <button
                                onClick={() => {
                                    execCommand('formatBlock', 'h4');
                                    setShowHeadings(false);
                                }}
                                className='w-full text-left px-3 py-2 hover:bg-gray-100 text-sm font-bold'
                            >
                                Heading 4
                            </button>
                            <button
                                onClick={() => {
                                    execCommand('formatBlock', 'h5');
                                    setShowHeadings(false);
                                }}
                                className='w-full text-left px-3 py-2 hover:bg-gray-100 text-xs font-bold'
                            >
                                Heading 5
                            </button>
                            <button
                                onClick={() => {
                                    execCommand('formatBlock', 'h6');
                                    setShowHeadings(false);
                                }}
                                className='w-full text-left px-3 py-2 hover:bg-gray-100 text-xs font-bold'
                            >
                                Heading 6
                            </button>
                        </div>
                    )}
                </div>

                {/* Font Family Dropdown */}
                <div className='relative dropdown-container'>
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => setShowFontFamily(!showFontFamily)}
                        className='h-8 px-2 text-sm max-w-[100px] overflow-hidden'
                    >
                        <span className='truncate'>{currentFont}</span>
                        <ChevronDown className='h-3 w-3 ml-1 flex-shrink-0' />
                    </Button>
                    {showFontFamily && (
                        <div className='absolute top-10 left-0 bg-white border rounded-lg shadow-lg max-h-60 overflow-y-auto z-20 min-w-[150px]'>
                            {fontFamilies.map((font) => (
                                <button
                                    key={font}
                                    onClick={() => applyFontFamily(font)}
                                    className='w-full text-left px-3 py-2 hover:bg-gray-100 text-sm'
                                    style={{ fontFamily: font }}
                                >
                                    {font}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                <div className='w-px h-6 bg-gray-300 mx-1' />

                {/* Basic formatting */}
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

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('strikeThrough')}
                    className={`h-8 w-8 p-0 ${isActive.strikethrough ? 'bg-gray-200' : ''}`}
                >
                    <Strikethrough className='h-4 w-4' />
                </Button>

                <div className='w-px h-6 bg-gray-300 mx-1' />

                {/* Font size controls */}
                <Button type='button' variant='ghost' size='sm' onClick={() => changeFontSize(-2)} className='h-8 w-8 p-0'>
                    <Minus className='h-4 w-4' />
                </Button>

                <span className='text-sm px-2 min-w-[2rem] text-center'>{fontSize}</span>

                <Button type='button' variant='ghost' size='sm' onClick={() => changeFontSize(2)} className='h-8 w-8 p-0'>
                    <Plus className='h-4 w-4' />
                </Button>

                <div className='w-px h-6 bg-gray-300 mx-1' />

                {/* Text Color */}
                <div className='relative dropdown-container'>
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => setShowColorPicker(!showColorPicker)}
                        className='h-8 w-8 p-0'
                    >
                        <Palette className='h-4 w-4' />
                    </Button>
                    {showColorPicker && (
                        <div className='absolute top-10 left-0 bg-white border rounded-lg shadow-lg p-3 z-30 w-68'>
                            <div className='text-xs font-semibold mb-2'>Text Color</div>
                            <div className='grid grid-cols-10 gap-1 max-w-[250px]'>
                                {colors.map((color) => (
                                    <button
                                        key={color}
                                        type='button'
                                        onClick={() => applyColor(color)}
                                        className='w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform'
                                        style={{ backgroundColor: color }}
                                        title={color}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* Background Color */}
                <div className='relative dropdown-container'>
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => setShowBackgroundColorPicker(!showBackgroundColorPicker)}
                        className='h-8 w-8 p-0'
                    >
                        <Highlighter className='h-4 w-4' />
                    </Button>
                    {showBackgroundColorPicker && (
                        <div className='absolute top-10 left-0 bg-white border rounded-lg shadow-lg p-3 z-30 w-68'>
                            <div className='text-xs font-semibold mb-2'>Background Color</div>
                            <div className='grid grid-cols-10 gap-1 max-w-[250px]'>
                                <button
                                    type='button'
                                    onClick={() => applyColor('transparent', true)}
                                    className='w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform bg-white relative'
                                    title='No color'
                                >
                                    <span className='absolute inset-0 text-red-500 text-xs flex items-center justify-center'>
                                        ✕
                                    </span>
                                </button>
                                {colors.map((color) => (
                                    <button
                                        key={color}
                                        type='button'
                                        onClick={() => applyColor(color, true)}
                                        className='w-6 h-6 rounded border border-gray-300 hover:scale-110 transition-transform'
                                        style={{ backgroundColor: color }}
                                        title={color}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className='w-px h-6 bg-gray-300 mx-1' />

                {/* Alignment */}
                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('justifyLeft')}
                    className='h-8 w-8 p-0'
                >
                    <AlignLeft className='h-4 w-4' />
                </Button>

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('justifyCenter')}
                    className='h-8 w-8 p-0'
                >
                    <AlignCenter className='h-4 w-4' />
                </Button>

                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => execCommand('justifyRight')}
                    className='h-8 w-8 p-0'
                >
                    <AlignRight className='h-4 w-4' />
                </Button>

                {/* Lists */}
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

                {/* More options toggle */}
                <Button
                    type='button'
                    variant='ghost'
                    size='sm'
                    onClick={() => setShowMoreOptions(!showMoreOptions)}
                    className={`h-8 w-8 p-0 ${showMoreOptions ? 'bg-gray-200' : ''}`}
                >
                    <MoreHorizontal className='h-4 w-4' />
                </Button>
            </div>

            {/* Extended toolbar */}
            {showMoreOptions && (
                <div className='flex items-center gap-1 p-2 border-b bg-gray-25 flex-wrap'>
                    {/* Advanced formatting */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('superscript')}
                        className='h-8 w-8 p-0'
                    >
                        <Superscript className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('subscript')}
                        className='h-8 w-8 p-0'
                    >
                        <Subscript className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={clearFormatting}
                        className='h-8 w-8 p-0'
                        title='Clear Formatting'
                    >
                        <RotateCcw className='h-4 w-4' />
                    </Button>

                    <div className='w-px h-6 bg-gray-300 mx-1' />

                    {/* Indentation */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('outdent')}
                        className='h-8 w-8 p-0'
                    >
                        <IndentDecrease className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('indent')}
                        className='h-8 w-8 p-0'
                    >
                        <IndentIncrease className='h-4 w-4' />
                    </Button>

                    <div className='w-px h-6 bg-gray-300 mx-1' />

                    {/* Insert options */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={insertLink}
                        className='h-8 w-8 p-0'
                        title='Insert Link (Ctrl+K)'
                    >
                        <Link className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={insertImage}
                        className='h-8 w-8 p-0'
                        title='Insert Image'
                    >
                        <Image className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={insertTable}
                        className='h-8 w-8 p-0'
                        title='Insert Table'
                    >
                        <Table className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={insertCheckbox}
                        className='h-8 w-8 p-0'
                        title='Insert Checkbox'
                    >
                        <CheckSquare className='h-4 w-4' />
                    </Button>

                    <div className='w-px h-6 bg-gray-300 mx-1' />

                    {/* Special content */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('formatBlock', 'blockquote')}
                        className='h-8 w-8 p-0'
                        title='Quote'
                    >
                        <Quote className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('formatBlock', 'pre')}
                        className='h-8 w-8 p-0'
                        title='Code Block'
                    >
                        <Code className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('insertHorizontalRule')}
                        className='h-8 w-8 p-0'
                        title='Insert Horizontal Line'
                    >
                        <Minus className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={insertPageBreak}
                        className='h-8 w-8 p-0'
                        title='Insert Page Break'
                    >
                        <FileText className='h-4 w-4' />
                    </Button>

                    <div className='w-px h-6 bg-gray-300 mx-1' />

                    {/* Date/Time */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={insertDate}
                        className='h-8 w-8 p-0'
                        title='Insert Date'
                    >
                        <Calendar className='h-4 w-4' />
                    </Button>

                    {/* Special symbols dropdown */}
                    <div className='relative dropdown-container'>
                        <Button
                            type='button'
                            variant='ghost'
                            size='sm'
                            className='h-8 w-8 p-0'
                            title='Insert Symbol'
                            onClick={() => {
                                const symbol = prompt(`Choose a symbol:\n${specialSymbols.join(' ')}`);
                                if (symbol && specialSymbols.includes(symbol)) {
                                    insertSymbol(symbol);
                                }
                            }}
                        >
                            <Hash className='h-4 w-4' />
                        </Button>
                    </div>

                    <div className='w-px h-6 bg-gray-300 mx-1' />

                    {/* History */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('undo')}
                        className='h-8 w-8 p-0'
                        title='Undo (Ctrl+Z)'
                    >
                        <Undo className='h-4 w-4' />
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => execCommand('redo')}
                        className='h-8 w-8 p-0'
                        title='Redo (Ctrl+Shift+Z)'
                    >
                        <Redo className='h-4 w-4' />
                    </Button>
                </div>
            )}

            {/* Utility toolbar */}
            <div className='flex items-center justify-between gap-2 p-2 border-b bg-gray-25 text-sm'>
                <div className='flex items-center gap-2'>
                    {/* File operations */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={saveDocument}
                        className='h-7 px-2 text-xs'
                        title='Save as HTML (Ctrl+S)'
                    >
                        <Save className='h-3 w-3 mr-1' />
                        Save
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={printDocument}
                        className='h-7 px-2 text-xs'
                        title='Print'
                    >
                        <Printer className='h-3 w-3 mr-1' />
                        Print
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={() => setShowFindReplace(!showFindReplace)}
                        className='h-7 px-2 text-xs'
                        title='Find & Replace (Ctrl+F)'
                    >
                        <Search className='h-3 w-3 mr-1' />
                        Find
                    </Button>

                    {/* Format painter */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={copyFormatting}
                        className='h-7 px-2 text-xs'
                        title='Copy Format'
                    >
                        <Copy className='h-3 w-3 mr-1' />
                        Copy Format
                    </Button>

                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={pasteFormatting}
                        className='h-7 px-2 text-xs'
                        title='Paste Format'
                    >
                        <ClipboardPaste className='h-3 w-3 mr-1' />
                        Paste Format
                    </Button>
                </div>

                <div className='flex items-center gap-4'>
                    {/* Word count */}
                    <div className='text-xs text-gray-600'>
                        Words: {wordCount} | Characters: {charCount}
                    </div>

                    {/* Fullscreen toggle */}
                    <Button
                        type='button'
                        variant='ghost'
                        size='sm'
                        onClick={toggleFullscreen}
                        className='h-7 w-7 p-0'
                        title={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
                    >
                        {isFullscreen ? <EyeOff className='h-3 w-3' /> : <Eye className='h-3 w-3' />}
                    </Button>
                </div>
            </div>

            {/* Find & Replace Panel */}
            {showFindReplace && (
                <div className='p-3 border-b bg-yellow-50'>
                    <div className='flex items-center gap-2 mb-2'>
                        <input
                            type='text'
                            placeholder='Find...'
                            value={findText}
                            onChange={(e) => setFindText(e.target.value)}
                            className='px-2 py-1 border rounded text-sm flex-1'
                        />
                        <input
                            type='text'
                            placeholder='Replace with...'
                            value={replaceText}
                            onChange={(e) => setReplaceText(e.target.value)}
                            className='px-2 py-1 border rounded text-sm flex-1'
                        />
                        <Button type='button' onClick={findAndReplace} className='h-8 px-3 text-sm' disabled={!findText}>
                            Replace All
                        </Button>
                        <Button
                            type='button'
                            variant='ghost'
                            onClick={() => setShowFindReplace(false)}
                            className='h-8 w-8 p-0'
                        >
                            <X className='h-4 w-4' />
                        </Button>
                    </div>
                </div>
            )}

            {/* Editor */}
            <div
                ref={editorRef}
                contentEditable
                onInput={handleInput}
                onKeyDown={handleKeyDown}
                onMouseUp={updateActiveStates}
                onKeyUp={updateActiveStates}
                className={`min-h-[300px] p-4 focus:outline-none text-base leading-relaxed overflow-auto ${
                    isFullscreen ? 'flex-1' : ''
                }`}
                style={{ wordBreak: 'break-word' }}
                data-placeholder={placeholder}
                suppressContentEditableWarning={true}
            />

            <style jsx>{`
                [contenteditable]:empty:before {
                    content: attr(data-placeholder);
                    color: #9ca3af;
                    pointer-events: none;
                    font-style: italic;
                }

                [contenteditable] h1 {
                    font-size: 2rem;
                    font-weight: bold;
                    margin: 1rem 0;
                    line-height: 1.2;
                }

                [contenteditable] h2 {
                    font-size: 1.75rem;
                    font-weight: bold;
                    margin: 0.875rem 0;
                    line-height: 1.25;
                }

                [contenteditable] h3 {
                    font-size: 1.5rem;
                    font-weight: bold;
                    margin: 0.75rem 0;
                    line-height: 1.3;
                }

                [contenteditable] h4 {
                    font-size: 1.25rem;
                    font-weight: bold;
                    margin: 0.625rem 0;
                    line-height: 1.35;
                }

                [contenteditable] h5 {
                    font-size: 1.125rem;
                    font-weight: bold;
                    margin: 0.5rem 0;
                    line-height: 1.4;
                }

                [contenteditable] h6 {
                    font-size: 1rem;
                    font-weight: bold;
                    margin: 0.375rem 0;
                    line-height: 1.4;
                }

                [contenteditable] blockquote {
                    border-left: 4px solid #e5e7eb;
                    padding-left: 1rem;
                    margin: 1rem 0;
                    color: #6b7280;
                    font-style: italic;
                    background-color: #f9fafb;
                    padding: 1rem;
                    border-radius: 0 0.375rem 0.375rem 0;
                }

                [contenteditable] pre {
                    background-color: #f3f4f6;
                    padding: 1rem;
                    border-radius: 0.375rem;
                    font-family: 'Courier New', 'Monaco', 'Menlo', monospace;
                    font-size: 0.875rem;
                    overflow-x: auto;
                    margin: 1rem 0;
                    border: 1px solid #e5e7eb;
                    color: #374151;
                }

                [contenteditable] ul,
                [contenteditable] ol {
                    padding-left: 2rem;
                    margin: 1rem 0;
                }

                [contenteditable] ul {
                    list-style-type: disc;
                }

                [contenteditable] ol {
                    list-style-type: decimal;
                }

                [contenteditable] li {
                    margin: 0.25rem 0;
                    line-height: 1.6;
                }

                [contenteditable] a {
                    color: #2563eb;
                    text-decoration: underline;
                    transition: color 0.2s;
                }

                [contenteditable] a:hover {
                    color: #1d4ed8;
                }

                [contenteditable] table {
                    border-collapse: collapse;
                    width: 100%;
                    margin: 1rem 0;
                    border: 1px solid #d1d5db;
                    border-radius: 0.375rem;
                    overflow: hidden;
                }

                [contenteditable] table td,
                [contenteditable] table th {
                    border: 1px solid #d1d5db;
                    padding: 0.75rem;
                    min-width: 80px;
                    text-align: left;
                }

                [contenteditable] table th {
                    background-color: #f3f4f6;
                    font-weight: 600;
                }

                [contenteditable] table tr:nth-child(even) {
                    background-color: #f9fafb;
                }

                [contenteditable] hr {
                    border: none;
                    height: 2px;
                    background: linear-gradient(90deg, #e5e7eb, #9ca3af, #e5e7eb);
                    margin: 2rem 0;
                    border-radius: 1px;
                }

                [contenteditable] img {
                    max-width: 100%;
                    height: auto;
                    border-radius: 0.375rem;
                    margin: 0.5rem 0;
                    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
                }

                [contenteditable] sup {
                    font-size: 0.75em;
                    vertical-align: super;
                }

                [contenteditable] sub {
                    font-size: 0.75em;
                    vertical-align: sub;
                }

                [contenteditable] input[type='checkbox'] {
                    margin-right: 0.5rem;
                    vertical-align: middle;
                }

                /* Page break styling */
                [contenteditable] div[style*='page-break-before'] {
                    page-break-before: always;
                    margin: 2rem 0;
                    border-top: 2px dashed #9ca3af;
                    text-align: center;
                    padding: 1rem;
                    color: #6b7280;
                    font-size: 0.875rem;
                    background-color: #f9fafb;
                }

                /* Print styles */
                @media print {
                    [contenteditable] div[style*='page-break-before'] {
                        display: none;
                    }
                }

                /* Selection styling */
                [contenteditable]::selection {
                    background-color: #dbeafe;
                }

                /* Focus styles */
                [contenteditable]:focus {
                    outline: none;
                    box-shadow: inset 0 0 0 2px #3b82f6;
                }

                /* Fullscreen styles */
                ${isFullscreen
                    ? `
                    .fixed {
                        display: flex;
                        flex-direction: column;
                    }
                `
                    : ''}
            `}</style>
        </div>
    );
}
