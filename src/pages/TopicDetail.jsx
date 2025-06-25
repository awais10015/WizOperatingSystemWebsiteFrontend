
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from '../axios';
import Toast from '../components/Toast';

const TopicDetail = () => {
  const { id } = useParams();
  const [topic, setTopic] = useState(null);
  const [comments, setComments] = useState([]);
  const [text, setText] = useState('');
  const [media, setMedia] = useState(null);
  const [toast, setToast] = useState(null);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2000);
  };

  const fetchData = async () => {
    const topicRes = await axios.get(`/forum/topics/${id}`);
    setTopic(topicRes.data);

    const commentsRes = await axios.get(`/forum/topics/${id}/comments`);
    setComments(commentsRes.data);
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const handleComment = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      showToast("Please log in to comment.");
      return;
    }

    if (!text.trim() && !media) {
      showToast("Please write a comment or attach media.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append('text', text);
      if (media) formData.append('media', media);

      await axios.post(`/forum/topics/${id}/comments`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
      });
      setText('');
      setMedia(null);
      fetchData();
    } catch (err) {
      showToast("Error posting comment.");
    }
  };

  const toggleReaction = async (commentId, type) => {
    const token = localStorage.getItem('token');
    if (!token) {
      showToast("Please log in to like or dislike comments.");
      return;
    }

    try {
      await axios.patch(`/forum/comments/${commentId}/${type}`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchData();
    } catch (err) {
      showToast("Error updating reaction.");
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto relative">
      {toast && <Toast message={toast} />}
      
      {topic && (
        <div className="bg-white shadow-md rounded-xl p-6 mb-6">
          <h2 className="text-3xl font-bold text-gray-900">{topic.title}</h2>
          <p className="text-gray-700 mt-2">{topic.content}</p>
          <p className="text-sm text-gray-400 mt-2">by {topic.author?.username}</p>
        </div>
      )}

      <div className="bg-white p-6 rounded-xl shadow-md mb-6">
        <h3 className="text-2xl font-semibold mb-4">Comments</h3>
        <div className="space-y-4 mb-6">
          {comments.map((c) => (
            <div key={c._id} className="p-4 border border-gray-200 rounded-lg shadow-sm">
              <p className="text-sm text-gray-500 mb-1">
                {c.author?.username} — {new Date(c.createdAt).toLocaleString()}
              </p>
              <p className="text-gray-800">{c.text}</p>
              {c.mediaUrl && (
                <img
                  src={`http://localhost:5000${c.mediaUrl}`}
                  alt="media"
                  className="w-40 mt-2 rounded-md border"
                />
              )}
              <div className="flex gap-4 mt-3 text-sm text-gray-600">
                <button
                  onClick={() => toggleReaction(c._id, 'like')}
                  className="hover:text-blue-600 transition"
                >
                  👍 {c.likes.length}
                </button>
                <button
                  onClick={() => toggleReaction(c._id, 'dislike')}
                  className="hover:text-red-600 transition"
                >
                  👎 {c.dislikes.length}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div>
          <textarea
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
            placeholder="Write a comment..."
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={4}
          ></textarea>
          <input
            type="file"
            onChange={(e) => setMedia(e.target.files[0])}
            className="mt-3 text-sm"
          />
          <button
            className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-2 rounded-lg mt-3 transition duration-200"
            onClick={handleComment}
          >
            Post Comment
          </button>
        </div>
      </div>
    </div>
  );
};

export default TopicDetail;
