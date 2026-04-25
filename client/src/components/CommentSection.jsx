import React, { useState, useEffect } from 'react';
import { FiMessageSquare, FiSend, FiUser } from 'react-icons/fi';

const CommentSection = ({ itemId, itemType }) => {
    const [comments, setComments] = useState([]);
    const [newComment, setNewComment] = useState('');
    const [loading, setLoading] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const fetchComments = async () => {
            try {
                const res = await fetch(`http://localhost:5000/api/comments/${itemType}/${itemId}`);
                if (res.ok) {
                    const data = await res.json();
                    setComments(data);
                }
            } catch (error) {
                console.error("Error fetching comments:", error);
            }
        };

        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }

        fetchComments();
    }, [itemId, itemType]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        setLoading(true);
        try {
            const commentData = {
                text: newComment,
                item_id: itemId,
                item_type: itemType,
                user_id: user ? user._id || user.id : null, // Backend handles null as Guest
                user_name: user ? user.name : 'Guest'
            };

            const res = await fetch('http://localhost:5000/api/comments', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(commentData)
            });

            if (res.ok) {
                const savedComment = await res.json();
                setComments([savedComment, ...comments]);
                setNewComment('');
            } else {
                alert('Failed to post comment');
            }
        } catch (error) {
            console.error("Error posting comment:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ marginTop: '2rem', backgroundColor: 'white', borderRadius: '16px', padding: '2rem', boxShadow: '0 4px 6px rgba(0,0,0,0.05)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', fontSize: '1.2rem', marginBottom: '1.5rem', color: '#1f2937' }}>
                <FiMessageSquare /> Comments
            </h3>

            {/* Comment Form */}
            <form onSubmit={handleSubmit} style={{ marginBottom: '2rem', display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                    <input
                        type="text"
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder={user ? `Comment as ${user.name}...` : "Add a comment as Guest..."}
                        style={{ width: '100%', padding: '0.8rem 1rem', borderRadius: '8px', border: '1px solid #e5e7eb', outline: 'none' }}
                    />
                </div>
                <button
                    type="submit"
                    disabled={loading || !newComment.trim()}
                    style={{
                        backgroundColor: '#0066ff', color: 'white', border: 'none', borderRadius: '8px', padding: '0 1.5rem',
                        cursor: loading ? 'not-allowed' : 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: '600'
                    }}
                >
                    <FiSend /> {loading ? 'Posting...' : 'Post'}
                </button>
            </form>

            {/* Comments List */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {comments.length === 0 ? (
                    <p style={{ color: '#9ca3af', fontStyle: 'italic' }}>No comments yet. Be the first to comment!</p>
                ) : (
                    comments.map((comment) => (
                        <div key={comment.id} style={{ display: 'flex', gap: '1rem' }}>
                            <div style={{
                                width: '40px', height: '40px', borderRadius: '50%', backgroundColor: comment.user_id ? '#dbeafe' : '#f3f4f6',
                                display: 'flex', alignItems: 'center', justifyContent: 'center', color: comment.user_id ? '#1e40af' : '#6b7280'
                            }}>
                                <FiUser />
                            </div>
                            <div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                                    <span style={{ fontWeight: '600', color: '#374151' }}>{comment.user_name}</span>
                                    <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}>
                                        {new Date(comment.created_at).toLocaleDateString()}
                                    </span>
                                </div>
                                <p style={{ color: '#4b5563', lineHeight: '1.5' }}>{comment.text}</p>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default CommentSection;
