import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import api from '../api/axios';

export default function PostView(){
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    (async () => {
      const res = await api.get(`/posts/${id}`);
      setPost(res.data.post);
      setComments(res.data.comments);
    })();
  }, [id]);

  const submitComment = async () => {
    await api.post(`/comments/${id}`, { text });
    const res = await api.get(`/comments/${id}`);
    setComments(res.data);
    setText('');
  };

  if (!post) return <div>Loading...</div>;
  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded">
      <h1 className="text-2xl font-bold">{post.title}</h1>
      <p className="text-sm text-gray-500">By {post.author?.name} • {new Date(post.createdAt).toLocaleString()}</p>
      {post.image && <img src={`${import.meta.env.VITE_API_URL.replace('/api','')}${post.image}`} alt="" className="my-4 max-h-96 object-cover w-full" />}
      <div className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
      <div className="mt-6">
        <h3 className="font-semibold">Comments</h3>
        {comments.map(c => (
          <div key={c._id} className="border p-2 my-2 rounded">
            <strong>{c.user?.name}</strong>
            <p>{c.text}</p>
          </div>
        ))}
        <div className="mt-2">
          <textarea value={text} onChange={e=>setText(e.target.value)} className="w-full border p-2 rounded" placeholder="Write comment..." />
          <button onClick={submitComment} className="mt-2 bg-blue-600 text-white px-3 py-1 rounded">Comment</button>
        </div>
      </div>
    </div>
  );
}
