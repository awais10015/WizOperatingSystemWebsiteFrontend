
import React, { useEffect, useState } from 'react';
import axios from '../axios';
import { useNavigate } from 'react-router-dom';
import Toast from '../components/Toast';

const Forum = () => {
  const [topics, setTopics] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const fetchTopics = async () => {
    const res = await axios.get('/forum/topics');
    setTopics(res.data);
  };

  const handleCreate = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      showToast("Please log in to create a topic.");
      return;
    }

    try {
      await axios.post(
        '/forum/topics',
        { title, content },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle('');
      setContent('');
      fetchTopics();
    } catch (err) {
      showToast("Error creating topic.");
    }
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  return (
    <div className="p-6 max-w-4xl mx-auto relative">
      {toast && <Toast message={toast} />}
      
      <div className="bg-white shadow-md rounded-xl p-6 mb-6">
        <h2 className="text-3xl font-bold mb-4">Create New Topic</h2>
        <input
          className="w-full mb-3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          className="w-full mb-3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Description"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          rows={4}
        ></textarea>
        <button
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg transition duration-200"
          onClick={handleCreate}
        >
          Post
        </button>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-4">All Topics</h3>
        <div className="space-y-4">
          {topics.map((t) => (
            <div
              key={t._id}
              className="p-4 bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer"
              onClick={() => navigate(`/forum/${t._id}`)}
            >
              <h4 className="text-lg font-bold text-gray-800">{t.title}</h4>
              <p className="text-gray-600 mt-1 line-clamp-2">{t.content}</p>
              <p className="text-sm text-gray-400 mt-2">by {t.author?.username}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Forum;
