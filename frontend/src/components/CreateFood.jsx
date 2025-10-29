import axios from 'axios';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';

const CreateFood = () => {
  const { isDark } = useTheme();
  const [form, setForm] = useState({
    video: '',
    name: '',
    description: ''
  });
  const [videoPreview, setVideoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [dragActive, setDragActive] = useState(false);

  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};
    
    if (!form.video) {
      newErrors.video = 'Video is required';
    } else if (form.video.size > 50 * 1024 * 1024) { // 50MB limit
      newErrors.video = 'Video size must be less than 50MB';
    }
    
    if (!form.name.trim()) {
      newErrors.name = 'Food name is required';
    } else if (form.name.trim().length < 3) {
      newErrors.name = 'Food name must be at least 3 characters';
    }
    
    if (!form.description.trim()) {
      newErrors.description = 'Description is required';
    } else if (form.description.trim().length < 10) {
      newErrors.description = 'Description must be at least 10 characters';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    
    if (name === "video" && files && files[0]) {
      const file = files[0];
      if (file.type.startsWith('video/')) {
        setForm({
          ...form,
          [name]: file
        });
        setVideoPreview(URL.createObjectURL(file));
      } else {
        setErrors(prev => ({ ...prev, video: 'Please select a valid video file' }));
      }
    } else {
      setForm({
        ...form,
        [name]: value
      });
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      if (file.type.startsWith('video/')) {
        setForm({
          ...form,
          video: file
        });
        setVideoPreview(URL.createObjectURL(file));
        setErrors(prev => ({ ...prev, video: '' }));
      } else {
        setErrors(prev => ({ ...prev, video: 'Please drop a valid video file' }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setLoading(true);
    setErrors({});
    
    try {
      const formData = new FormData();
      formData.append('video', form.video);
      formData.append('name', form.name.trim());
      formData.append('description', form.description.trim());

      await axios.post('http://localhost:5000/api/food/', formData, {
        withCredentials: true,
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      
      navigate('/dashboard');
    } catch (error) {
      console.error('Error creating food item:', error);
      setErrors({
        submit: error.response?.data?.message || 'Failed to create food item. Please try again.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-700 ${
      isDark ? 'bg-gradient-to-br from-black via-black to-black' : 'bg-gradient-to-br from-orange-50 via-white to-orange-50'
    }`}>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className={`text-4xl font-bold mb-2 ${
            isDark ? 'text-white' : 'text-gray-900'
          }`}>
            Create Food Reel
          </h1>
          <p className={`text-lg ${
            isDark ? 'text-gray-300' : 'text-gray-600'
          }`}>
            Share your delicious creations with the world
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          <form
            className={`rounded-3xl shadow-2xl p-8 space-y-8 transition-all duration-700 ${
              isDark 
                ? 'bg-black/80 backdrop-blur-xl border border-gray-700/50' 
                : 'bg-white/80 backdrop-blur-xl border border-white/50'
            }`}
            onSubmit={handleSubmit}
          >
            {/* Video Upload Section */}
            <div className="space-y-4">
              <label className={`block text-lg font-semibold ${
                isDark ? 'text-white' : 'text-gray-800'
              }`}>
                Video Upload
              </label>
              
              {/* Drag and Drop Area */}
              <div
                className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
                  dragActive
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                    : errors.video
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : isDark
                    ? 'border-gray-600 hover:border-gray-500'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  name="video"
                  id="video"
                  accept="video/*"
                  onChange={handleChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  required
                />
                
                <div className="space-y-4">
                  <div className={`text-6xl ${
                    isDark ? 'text-gray-400' : 'text-gray-500'
                  }`}>
                    📹
                  </div>
                  <div>
                    <p className={`text-lg font-medium ${
                      isDark ? 'text-white' : 'text-gray-800'
                    }`}>
                      {form.video ? form.video.name : 'Drop your video here or click to browse'}
                    </p>
                    <p className={`text-sm ${
                      isDark ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      MP4, MOV, AVI up to 50MB
                    </p>
                  </div>
                </div>
              </div>
              
              {errors.video && (
                <p className="text-red-500 text-sm flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.video}
                </p>
              )}
              
              {/* Video Preview */}
              {videoPreview && (
                <div className="relative rounded-2xl overflow-hidden shadow-lg">
                  <video
                    src={videoPreview}
                    controls
                    className="w-full h-64 object-cover"
                    poster=""
                  />
                  <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-sm rounded-full p-2">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                    </svg>
                  </div>
                </div>
              )}
            </div>

            {/* Food Name Input */}
            <div className="space-y-3">
              <label className={`block text-lg font-semibold ${
                isDark ? 'text-white' : 'text-gray-800'
              }`} htmlFor="name">
                Food Name
              </label>
              <input
                type="text"
                name="name"
                id="name"
                value={form.name}
                onChange={handleChange}
                className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-500/20 ${
                  errors.name
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : isDark
                    ? 'border-gray-600 bg-black/50 text-white placeholder-gray-400 focus:border-orange-500'
                    : 'border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-500 focus:border-orange-500'
                }`}
                placeholder="Enter the name of your dish"
                required
              />
              {errors.name && (
                <p className="text-red-500 text-sm flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.name}
                </p>
              )}
            </div>

            {/* Description Input */}
            <div className="space-y-3">
              <label className={`block text-lg font-semibold ${
                isDark ? 'text-white' : 'text-gray-800'
              }`} htmlFor="description">
                Description
              </label>
              <textarea
                name="description"
                id="description"
                value={form.description}
                onChange={handleChange}
                className={`w-full px-6 py-4 rounded-2xl border-2 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-orange-500/20 resize-none ${
                  errors.description
                    ? 'border-red-500 bg-red-50 dark:bg-red-900/20'
                    : isDark
                    ? 'border-gray-600 bg-black/50 text-white placeholder-gray-400 focus:border-orange-500'
                    : 'border-gray-300 bg-gray-50 text-gray-800 placeholder-gray-500 focus:border-orange-500'
                }`}
                placeholder="Tell us about your delicious creation..."
                rows={4}
                required
              />
              <div className="flex justify-between items-center">
                {errors.description && (
                  <p className="text-red-500 text-sm flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                    </svg>
                    {errors.description}
                  </p>
                )}
                <p className={`text-sm ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  {form.description.length}/500
                </p>
              </div>
            </div>

            {/* Submit Error */}
            {errors.submit && (
              <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl p-4">
                <p className="text-red-600 dark:text-red-400 text-sm flex items-center">
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.submit}
                </p>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-4 px-8 rounded-2xl font-semibold text-lg transition-all duration-300 transform ${
                loading
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white shadow-lg hover:shadow-xl active:scale-95'
              }`}
            >
              {loading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white mr-3"></div>
                  Creating Food Reel...
                </div>
              ) : (
                'Create Food Reel'
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateFood;