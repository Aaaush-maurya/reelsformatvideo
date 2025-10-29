import axios from "axios";
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useTheme } from '../contexts/ThemeContext';

const Profile = () => {
  const { id } = useParams();
  const { isDark, toggleTheme } = useTheme();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [videos, setVideos] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/food-partner/${id}`, { withCredentials: true })
      .then((response) => {
        setProfile(response.data.foodPartner)
        setVideos(response.data.foodPartner.foodItems)
        console.log(response.data.foodPartner)
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
        setTimeout(() => setIsLoaded(true), 100);
      });
  }, [id]);

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setIsVideoModalOpen(true);
  };

  const closeVideoModal = () => {
    setSelectedVideo(null);
    setIsVideoModalOpen(false);
  };

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEscKey = (event) => {
      if (event.key === 'Escape' && isVideoModalOpen) {
        closeVideoModal();
      }
    };

    if (isVideoModalOpen) {
      document.addEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
      document.body.style.overflow = 'unset'; // Restore scrolling
    };
  }, [isVideoModalOpen]);

  if (loading) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-black' : 'bg-gradient-to-br from-orange-50 to-red-50'
      }`}>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-white text-2xl">🍽️</span>
          </div>
          <p className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Loading delicious content...</p>
        </div>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className={`min-h-screen flex items-center justify-center ${
        isDark ? 'bg-black' : 'bg-gradient-to-br from-orange-50 to-red-50'
      }`}>
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">❌</span>
          </div>
          <p className={`text-xl font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-4`}>Profile not found</p>
          <Link
            to="/"
            className={`inline-block px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
              isDark
                ? 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
                : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white'
            }`}
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-all duration-700 ${
      isDark 
        ? 'bg-black' 
        : 'bg-gray-50'
    }`}>

      {/* Navigation */}
      <nav className={`relative z-50 px-4 sm:px-6 lg:px-8 py-4 sm:py-6 backdrop-blur-md border-b transition-all duration-500 ${
        isDark 
          ? 'bg-black/90 border-gray-700/50' 
          : 'bg-white/90 border-orange-200/50'
      }`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3 sm:space-x-4 hover:opacity-80 transition-opacity">
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-bold text-sm sm:text-lg">🍽️</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-clip-text text-transparent tracking-tight">
              FoodReel
            </h1>
          </Link>
          <div className="flex items-center space-x-3 sm:space-x-6">
            <button
              onClick={toggleTheme}
              className={`p-2 sm:p-2.5 rounded-lg transition-all duration-300 hover:scale-105 ${
isDark 
                ? 'bg-black hover:bg-gray-900 text-yellow-400 border border-gray-700' 
                : 'bg-orange-100 hover:bg-orange-200 text-orange-600 border border-orange-200'
              }`}
            >
              <span className="text-base sm:text-lg">{isDark ? '☀️' : '🌙'}</span>
            </button>
            <div className="text-sm text-gray-600 dark:text-gray-300 font-medium">
              Partner Profile
            </div>
          </div>
        </div>
      </nav>

      {/* Profile Header */}
      <div className={`relative px-4 sm:px-6 lg:px-8 py-8 sm:py-12 transition-all duration-700 ${
        isDark ? 'bg-black border-gray-700' : 'bg-gray-100 border-gray-200'
      } border-b`}>
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center space-x-6">
            {/* Profile Picture */}
            <div className="flex-shrink-0">
              <div className={`w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden shadow-lg ${
                isDark ? 'bg-gray-700' : 'bg-gray-300'
              }`}>
                {profile.profileImage ? (
                  <img
                    src={profile.profileImage}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className={`w-full h-full flex items-center justify-center text-xl sm:text-2xl font-bold ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {profile.name?.charAt(0) || "B"}
                  </div>
                )}
              </div>
            </div>

            {/* Business Info */}
            <div className="flex-1 space-y-3">
              <div className={`rounded-lg px-4 py-3 ${
                isDark ? 'bg-black' : 'bg-gray-200'
              }`}>
                <p className={`text-lg font-medium ${
                  isDark ? 'text-white' : 'text-gray-900'
                }`}>
                  {profile.name || "Business Name"}
                </p>
              </div>
              <div className={`rounded-lg px-4 py-3 ${
                isDark ? 'bg-black' : 'bg-gray-200'
              }`}>
                <p className={`text-lg font-medium ${
                  isDark ? 'text-gray-300' : 'text-gray-700'
                }`}>
                  {profile.address || "Address"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>


      {/* Video Gallery Section */}
      <div className={`px-4 sm:px-6 lg:px-8 py-8 sm:py-12 ${
        isDark ? 'bg-black' : 'bg-gray-50'
      }`}>
        <div className="max-w-6xl mx-auto">
          <h3 className={`text-xl font-semibold mb-6 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Videos
          </h3>
          
          {videos.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {videos.map((v, idx) => (
                <div
                  key={idx}
                  className="group cursor-pointer"
                  onClick={() => handleVideoClick(v)}
                >
                  <div className={`relative aspect-square rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ${
                    isDark ? 'bg-black' : 'bg-gray-200'
                  }`}>
                    {v.video ? (
                      <video
                        src={v.video}
                        muted
                        className="w-full h-full object-cover"
                        poster=""
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className={`font-medium ${
                          isDark ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          Video
                        </span>
                      </div>
                    )}
                    
                    {/* Play button overlay */}
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center shadow-lg">
                        <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {Array.from({ length: 6 }, (_, idx) => (
                <div
                  key={idx}
                  className={`aspect-square rounded-lg flex items-center justify-center ${
                    isDark ? 'bg-black' : 'bg-gray-200'
                  }`}
                >
                  <span className={`font-medium ${
                    isDark ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    Video
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Video Modal */}
      {isVideoModalOpen && selectedVideo && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
          onClick={closeVideoModal}
        >
          <div 
            className="relative w-full max-w-5xl max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={closeVideoModal}
              className="absolute -top-2 -right-2 z-20 w-10 h-10 bg-red-600 hover:bg-red-700 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg"
            >
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            
            {/* Video container */}
            <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl flex flex-col">
              {selectedVideo.video ? (
                <div className="relative">
                  <video
                    src={selectedVideo.video}
                    controls
                    autoPlay
                    className="w-full h-auto max-h-[70vh] object-contain"
                  />
                </div>
              ) : (
                <div className="w-full h-64 flex items-center justify-center bg-gray-800">
                  <span className="text-white text-lg">Video not available</span>
                </div>
              )}
              
              {/* Video info */}
              <div className="p-4 bg-gray-900/95 border-t border-gray-700">
                <h3 className="text-lg font-semibold mb-2 text-white">
                  {selectedVideo.name || 'Untitled Video'}
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {selectedVideo.description || 'No description available'}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
