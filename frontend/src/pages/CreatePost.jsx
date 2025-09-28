import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createPost } from '../features/posts/postsSlice';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import { useNavigate } from 'react-router-dom';

export default function CreatePost(){
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [tags, setTags] = useState('');
  const [imageFile, setImageFile] = useState(null);
  const dispatch = useDispatch();
  const nav = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fd = new FormData();
    fd.append('title', title);
    fd.append('content', content);
    fd.append('tags', tags);
    if (imageFile) fd.append('image', imageFile);

    const res = await dispatch(createPost(fd));
    if (res.meta.requestStatus === 'fulfilled') {
      nav('/');
    } else {
      alert('Create post failed');
    }
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 rounded">
      <h2 className="text-xl mb-4">Create Post</h2>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title" className="w-full border p-2 rounded" />
        <ReactQuill value={content} onChange={setContent} />
        <input value={tags} onChange={e=>setTags(e.target.value)} placeholder="tags (comma separated)" className="w-full border p-2 rounded" />
        <input type="file" onChange={e=>setImageFile(e.target.files[0])} />
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Publish</button>
      </form>
    </div>
  );
}
