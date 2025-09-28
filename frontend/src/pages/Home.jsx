import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchPosts } from '../features/posts/postsSlice';
import { Link } from 'react-router-dom';

export default function Home(){
  const dispatch = useDispatch();
  const { posts, status } = useSelector(s => s.posts);

  useEffect(() => { dispatch(fetchPosts()); }, [dispatch]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Latest Posts</h1>
      {status === 'loading' && <div>Loading...</div>}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {posts.map(p => (
          <div key={p._id} className="bg-white p-4 rounded shadow">
            <h3 className="font-semibold text-lg"><Link to={`/post/${p._id}`}>{p.title}</Link></h3>
            <p className="text-sm text-gray-600">By {p.author?.name} • {new Date(p.createdAt).toLocaleString()}</p>
            <p className="mt-2 line-clamp-3" dangerouslySetInnerHTML={{__html: p.content.slice(0,200) + '...'}} />
          </div>
        ))}
      </div>
    </div>
  );
}
