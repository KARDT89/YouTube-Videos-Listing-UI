import React, { useEffect, useState } from 'react';

export default function App() {
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch('https://api.freeapi.app/api/v1/public/youtube/videos')
      .then((res) => res.json())
      .then((data) => {
        setVideos(data?.data?.data || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch videos');
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  if (error) return <div className="p-8 text-center text-red-500">{error}</div>;

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center text-white">YouTube Videos Listing UI</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videos.map((video, index) => (
          <div key={index} className="bg-gray-700 text-white rounded-xl shadow hover:shadow-lg transition overflow-hidden">
            <img
              src={video.items?.snippet?.thumbnails?.high?.url}
              alt={video.items?.snippet?.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h2 className="font-semibold line-clamp-2 mb-2">{video.items?.snippet?.title}</h2>
              <p className="text-sm ">{video.items?.snippet?.channelTitle}</p>
              <p className="text-xs  mt-1">
                {new Date(video.items?.snippet?.publishedAt).toLocaleDateString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}