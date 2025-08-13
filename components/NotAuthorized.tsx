import { Ban } from 'lucide-react';
import Link from 'next/link';

const NotAuthorized = () => {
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
};

export default NotAuthorized;
