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

  if (loading) return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-4">
      <div className="w-10 h-10 border-2 border-[#333] border-t-white rounded-full animate-spin" />
      <p className="text-[#444] text-xs tracking-[0.2em] uppercase">Loading videos...</p>
    </div>
  );

  if (error) return (
    <div className="min-h-screen bg-[#0a0a0a] flex flex-col items-center justify-center gap-3">
      <span className="text-white text-3xl">✕</span>
      <p className="text-[#555] text-xs tracking-[0.15em] uppercase">{error}</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-14 font-[DM_Sans]">

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-14">
        <p className="text-[0.65rem] tracking-[0.3em] uppercase text-[#333] mb-3">Library</p>
        <div className="flex items-end justify-between border-b border-[#1a1a1a] pb-6">
          <h1 className="font-[Bebas_Neue] text-5xl md:text-7xl text-white tracking-wider leading-none">
            YouTube Videos
          </h1>
          <span className="text-[#2a2a2a] font-light text-sm mb-1">{videos.length} videos</span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {videos.map((video, index) => {
          const snippet = video.items?.snippet;
          return (
            <div
              key={index}
              className="group bg-[#111] border border-[#1f1f1f] rounded-sm overflow-hidden cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-2 hover:border-[#3a3a3a]"
            >
              {/* Thumbnail */}
              <div className="relative overflow-hidden h-44">
                <img
                  src={snippet?.thumbnails?.high?.url}
                  alt={snippet?.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 group-hover:brightness-90"
                />
                <div className="absolute bottom-0 left-0 right-0 h-10  from-[#111] to-transparent" />
              </div>

              {/* Body */}
              <div className="px-4 pt-4 pb-5">
                <div className="w-6 h-px bg-[#2a2a2a] mb-3" />

                <h2 className="font-[Bebas_Neue] text-xl tracking-wider text-[#f0f0f0] leading-tight line-clamp-2">
                  {snippet?.title}
                </h2>

                <p className="text-[0.72rem] font-light text-[#555] mt-2 tracking-wide truncate">
                  {snippet?.channelTitle}
                </p>

                <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#1c1c1c]">
                  <p className="text-[0.6rem] tracking-[0.12em] uppercase text-[#333]">
                    {new Date(snippet?.publishedAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </p>
                  <span className="text-[0.6rem] tracking-[0.12em] uppercase text-[#2a2a2a]">
                    ▶ Watch
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-[#111] flex justify-center">
        <p className="text-[0.6rem] tracking-[0.25em] uppercase text-[#222]">YouTube Video Library</p>
      </div>

    </div>
  );
}