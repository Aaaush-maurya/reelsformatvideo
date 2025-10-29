import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios';
import { Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';

const Dashboard = () => {
  const { isDark } = useTheme();
  const { isFoodPartner } = useAuth();
  
  // States
  const [videos, setVideos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [likes, setLikes] = useState({});
  const [saves, setSaves] = useState({});
  const [comments, setComments] = useState({});
  const [likedVideos, setLikedVideos] = useState(new Set());
  const [savedVideos, setSavedVideos] = useState(new Set());
  
  // Refs
  const videoRefs = useRef([]);
  const containerRef = useRef(null);

  
  // Interaction handlers
  const handleLike = (videoId) => {
    setLikedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
        // Decrease like count
        setLikes(prevLikes => ({
          ...prevLikes,
          [videoId]: Math.max(0, (prevLikes[videoId] || 0) - 1)
        }));
      } else {
        newSet.add(videoId);
        // Increase like count
        setLikes(prevLikes => ({
          ...prevLikes,
          [videoId]: (prevLikes[videoId] || 0) + 1
        }));
      }
      return newSet;
    });
  };

  const handleSave = (videoId) => {
    setSavedVideos(prev => {
      const newSet = new Set(prev);
      if (newSet.has(videoId)) {
        newSet.delete(videoId);
        // Decrease save count
        setSaves(prevSaves => ({
          ...prevSaves,
          [videoId]: Math.max(0, (prevSaves[videoId] || 0) - 1)
        }));
      } else {
        newSet.add(videoId);
        // Increase save count
        setSaves(prevSaves => ({
          ...prevSaves,
          [videoId]: (prevSaves[videoId] || 0) + 1
        }));
      }
      return newSet;
    });
  };

  const handleComment = (videoId) => {
    setComments(prev => ({
      ...prev,
      [videoId]: (prev[videoId] || 0) + 1
    }));
  };

  // Fetch videos from API
  const fetchVideos = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get("http://localhost:5000/api/food/",{withCredentials:true});
      setVideos(response.data.foodItems);
    } catch (err) {
      console.error('Error fetching videos:', err);
      setError(err.message || 'Failed to fetch videos');
    } finally {
      setLoading(false);
    }
  };

  // Load videos on component mount
  useEffect(() => {
    fetchVideos();
  }, []);

  // Initialize video refs when videos change
  useEffect(() => {
    videoRefs.current = videoRefs.current.slice(0, videos.length);
  }, [videos]);

  // Handle video play/pause
  const togglePlayPause = () => {
    const currentVideo = videoRefs.current[currentVideoIndex];
    if (currentVideo) {
      if (isPlaying) {
        currentVideo.pause();
      } else {
        currentVideo.play();
      }
      setIsPlaying(!isPlaying);
    }
  };


  // Handle scroll to detect current video
  const handleScroll = () => {
    if (containerRef.current) {
      const scrollTop = containerRef.current.scrollTop;
      const videoHeight = window.innerHeight;
      const newIndex = Math.round(scrollTop / videoHeight);
      if (newIndex !== currentVideoIndex && newIndex >= 0 && newIndex < videos.length) {
        setCurrentVideoIndex(newIndex);
        // Pause all videos except current one
        videoRefs.current.forEach((video, index) => {
          if (video && index !== newIndex) {
            video.pause();
          }
        });
        // Play current video
        const currentVideo = videoRefs.current[newIndex];
        if (currentVideo) {
          currentVideo.play();
          setIsPlaying(true);
        }
      }
    }
  };

  // Auto-play current video when index changes
  useEffect(() => {
    const currentVideo = videoRefs.current[currentVideoIndex];
    if (currentVideo) {
      currentVideo.play();
      setIsPlaying(true);
    }
  }, [currentVideoIndex]);


  // Refresh videos function
  const refreshVideos = () => {
    fetchVideos();
  };

  // Loading state
  if (loading) {
    return (
      <div className={`h-screen w-full flex items-center justify-center transition-all duration-700 ${
        isDark ? 'bg-black' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <div className={`animate-spin rounded-full h-16 w-16 border-b-2 mx-auto mb-4 ${
            isDark ? 'border-orange-500' : 'border-orange-600'
          }`}></div>
          <p className={`text-lg ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>Loading videos...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className={`h-screen w-full flex items-center justify-center transition-all duration-700 ${
        isDark ? 'bg-black' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <div className={`text-6xl mb-4 ${
            isDark ? 'text-red-400' : 'text-red-500'
          }`}>⚠️</div>
          <p className={`text-lg mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>Failed to load videos</p>
          <p className={`text-sm mb-6 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>{error}</p>
          <button
            onClick={refreshVideos}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
              isDark
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
            }`}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (videos.length === 0) {
    return (
      <div className={`h-screen w-full flex items-center justify-center transition-all duration-700 ${
        isDark ? 'bg-black' : 'bg-gray-50'
      }`}>
        <div className="text-center">
          <div className={`text-6xl mb-4 ${
            isDark ? 'text-gray-400' : 'text-gray-500'
          }`}>📹</div>
          <p className={`text-lg mb-4 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>No videos available</p>
          <p className={`text-sm mb-6 ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>Check back later for new content</p>
          <button
            onClick={refreshVideos}
            className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 active:scale-95 ${
              isDark
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
            }`}
          >
            Refresh
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-black relative">
      {/* Desktop Layout */}
      <div className="hidden md:block">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-white">Food Reels</h1>
            {isFoodPartner() && (
              <Link
                to="/create-food"
                className="flex items-center space-x-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                </svg>
                <span>Create Food</span>
              </Link>
            )}
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {videos.map((video, idx) => (
              <div key={video._id} className="group relative bg-gray-900 rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300">
                {/* Video */}
                <div className="relative aspect-video">
                  <video
                    ref={el => videoRefs.current[idx] = el}
                    className="w-full h-full object-cover"
                    src={video.video}
                    loop
                    muted
                    playsInline
                    preload='metadata'
                    onClick={togglePlayPause}
                  />
                  
                  {/* Play Overlay */}
                  {!isPlaying && idx === currentVideoIndex && (
                    <div 
                      className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                      onClick={togglePlayPause}
                    >
                      <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl">
                        <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                  )}
                  
                  {/* Hover Play Button */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                      <svg className="w-5 h-5 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                </div>
                
                {/* Video Info */}
                <div className="p-4">
                  <h3 className="text-white font-semibold mb-2 truncate">{video.name || 'Untitled'}</h3>
                  <p className="text-gray-300 text-sm mb-4 line-clamp-2">{video.description || 'No description'}</p>
                  
                  {/* Actions */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button 
                        onClick={() => handleLike(video._id)}
                        className="flex items-center space-x-2 group"
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                          likedVideos.has(video._id) 
                            ? 'bg-pink-500/80' 
                            : 'bg-gray-700/50 hover:bg-gray-600/50'
                        }`}>
                          <svg className={`w-4 h-4 transition-colors duration-200 ${
                            likedVideos.has(video._id) 
                              ? 'text-white fill-current' 
                              : 'text-gray-300'
                          }`} fill={likedVideos.has(video._id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </div>
                        <span className="text-white text-sm">{likes[video._id] || 23}</span>
                      </button>

                      <button 
                        onClick={() => handleSave(video._id)}
                        className="flex items-center space-x-2 group"
                      >
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-200 ${
                          savedVideos.has(video._id) 
                            ? 'bg-white/90' 
                            : 'bg-gray-700/50 hover:bg-gray-600/50'
                        }`}>
                          <svg className={`w-4 h-4 transition-colors duration-200 ${
                            savedVideos.has(video._id) 
                              ? 'text-black fill-current' 
                              : 'text-gray-300'
                          }`} fill={savedVideos.has(video._id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                          </svg>
                        </div>
                        <span className="text-white text-sm">{saves[video._id] || 23}</span>
                      </button>

                      <button 
                        onClick={() => handleComment(video._id)}
                        className="flex items-center space-x-2 group"
                      >
                        <div className="w-8 h-8 rounded-full bg-gray-700/50 hover:bg-gray-600/50 flex items-center justify-center transition-all duration-200">
                          <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                          </svg>
                        </div>
                        <span className="text-white text-sm">{comments[video._id] || 45}</span>
                      </button>
                    </div>
                    
                    <Link 
                      to={"/food-partner/" + video.foodPartner}
                      className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded-lg transition-colors duration-200"
                    >
                      Visit Store
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden h-screen w-full overflow-hidden bg-black relative">
        <div 
          ref={containerRef}
          className="h-full overflow-y-auto snap-y snap-mandatory hide-scrollbar"
          onScroll={handleScroll}
        >
          {videos.map((video, idx) => (
            <div key={video._id} className="relative h-screen w-full snap-start">
              {/* Video */}
              <div className="absolute inset-0 w-full h-full">
                <video
                  ref={el => videoRefs.current[idx] = el}
                  className="w-full h-full object-cover"
                  src={video.video}
                  loop
                  muted
                  playsInline
                  preload='metadata'
                  onClick={togglePlayPause}
                />
                
                {/* Play Overlay */}
                {!isPlaying && idx === currentVideoIndex && (
                  <div 
                    className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer"
                    onClick={togglePlayPause}
                  >
                    <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-2xl">
                      <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8 5v14l11-7z"/>
                      </svg>
                    </div>
                  </div>
                )}
              </div>
              
              {/* Right Side Actions */}
              <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex flex-col items-center space-y-8 z-10">
                {/* Like */}
                <button 
                  onClick={() => handleLike(video._id)}
                  className="flex flex-col items-center space-y-2 group"
                >
                  <div className={`w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center group-active:scale-110 transition-all duration-200 ${
                    likedVideos.has(video._id) 
                      ? 'bg-pink-500/80' 
                      : 'bg-black/30'
                  }`}>
                    <svg className={`w-6 h-6 transition-colors duration-200 ${
                      likedVideos.has(video._id) 
                        ? 'text-white fill-current' 
                        : 'text-white'
                    }`} fill={likedVideos.has(video._id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </div>
                  <span className="text-white text-xs font-medium bg-black/40 px-2 py-1 rounded-full">
                    {likes[video._id] || 23}
                  </span>
                </button>

                {/* Save */}
                <button 
                  onClick={() => handleSave(video._id)}
                  className="flex flex-col items-center space-y-2 group"
                >
                  <div className={`w-12 h-12 rounded-full backdrop-blur-md flex items-center justify-center group-active:scale-110 transition-all duration-200 ${
                    savedVideos.has(video._id) 
                      ? 'bg-white/90' 
                      : 'bg-black/30'
                  }`}>
                    <svg className={`w-6 h-6 transition-colors duration-200 ${
                      savedVideos.has(video._id) 
                        ? 'text-black fill-current' 
                        : 'text-white'
                    }`} fill={savedVideos.has(video._id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </div>
                  <span className="text-white text-xs font-medium bg-black/40 px-2 py-1 rounded-full">
                    {saves[video._id] || 23}
                  </span>
                </button>

                {/* Comment */}
                <button 
                  onClick={() => handleComment(video._id)}
                  className="flex flex-col items-center space-y-2 group"
                >
                  <div className="w-12 h-12 rounded-full bg-black/30 backdrop-blur-md flex items-center justify-center group-active:scale-110 transition-transform">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <span className="text-white text-xs font-medium bg-black/40 px-2 py-1 rounded-full">
                    {comments[video._id] || 45}
                  </span>
                </button>
              </div>
              
              {/* Bottom Content */}
              <div className="absolute bottom-20 left-0 right-0 p-6 z-10">
                <div className="space-y-3">
                  {/* Description */}
                  <div className="text-white text-sm leading-tight max-w-[80%] drop-shadow-lg" style={{
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {video.description || 'description'}
                  </div>
                  
                  {/* Visit Store Button */}
                  <button className="text-white bg-orange-400 font-medium py-3 px-6 rounded-full text-sm hover:bg-white hover:bg-opacity-20 transition-all duration-200 border border-white border-opacity-30 backdrop-blur-sm">
                    <Link to={"/food-partner/" + video.foodPartner}>Visit Store</Link>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 z-20">
          <div className="flex justify-around items-center py-3">
            <div className="flex flex-col items-center space-y-1">
              <div className="w-6 h-6 flex items-center justify-center">
                <svg className="w-5 h-5 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              </div>
              <span className="text-white text-xs font-medium drop-shadow-lg">home</span>
            </div>

            <div className="flex flex-col items-center space-y-1 relative">
              <div className="w-6 h-6 flex items-center justify-center">
                <svg className="w-5 h-5 text-white drop-shadow-lg" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
              </div>
              <span className="text-white text-xs font-medium drop-shadow-lg">saved</span>
            </div>
          </div>
        </div>

        {/* Floating Action Button for Food Partners */}
        {isFoodPartner() && (
          <div className="fixed bottom-20 right-4 z-30">
            <Link
              to="/create-food"
              className="w-14 h-14 bg-orange-500 hover:bg-orange-600 text-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;