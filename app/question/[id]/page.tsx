import { Post } from '@/types';
import { answers } from '@/constants';
import PostCard from '@/components/PostCard'; // Import reusable components
import AnswerCard from '@/components/AnswerCard';
import AnswerForm from '@/components/AnswerForm';

async function getPost(id: string) {
    const res = await fetch(`http://localhost:3001/posts/${id}`, {
        headers: { 'Content-Type': 'application/json' },
        cache: 'no-store',
    });

    if (!res.ok) throw new Error('Failed to fetch post');

    const data = await res.json();

    console.log('Fetched post:', data);
    console.log('attachments:', data.data.attachments);

    return data.data as Post;
}

export default async function QuestionPage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const post = await getPost(id);

    return (
        <div className='min-h-screen bg-gray-50'>
            <div className='max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8'>
                {/* Question Card - Using PostCard with detailed view */}
                <div className='mb-8'>
                    <PostCard
                        post={post}
                        showAuthor={true}
                        isDetailed={true}
                        votingSize='lg'
                        // No voting handlers for server component - would need to be implemented with server actions
                    />
                </div>

                {/* Answers Section */}
                <div className='mb-8'>
                    <h2 className='text-xl font-bold text-gray-900 mb-6'>
                        {answers.length} Answer{answers.length !== 1 ? 's' : ''}
                    </h2>

                    <div className='space-y-6'>
                        {answers.map((answer) => (
                            <AnswerCard
                                key={answer.id}
                                answer={answer}
                                // No voting handlers for server component - would need to be implemented with server actions
                            />
                        ))}
                    </div>
                </div>

                {/* Answer Form */}
                <AnswerForm
                    // onSubmit={handleAnswerSubmit}
                    // onAddAttachment={handleAddAttachment}
                    placeholder='Write your answer here... Be specific and provide helpful details.'
                    submitButtonText='Post Answer'
                />
            </div>
        </div>
    );
}
