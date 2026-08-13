import React, { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { createVideo, updateVideo, deleteVideo, uploadImage } from '../lib/api';
import { VideoItem } from '../types';
import {
  Film,
  Plus,
  Trash2,
  Edit2,
  Eye,
  EyeOff,
  Upload,
  Link,
  Check,
  X,
  AlertCircle,
  Play,
  Sparkles,
} from 'lucide-react';

export const VideosManager: React.FC = () => {
  const { siteData, refreshData } = useSite();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVideo, setEditingVideo] = useState<VideoItem | null>(null);

  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [videoUrl, setVideoUrl] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [category, setCategory] = useState('Showroom Tour');
  const [isPublished, setIsPublished] = useState(true);
  const [isFeatured, setIsFeatured] = useState(false);

  // Upload Status
  const [isUploadingVideo, setIsUploadingVideo] = useState(false);
  const [isUploadingThumb, setIsUploadingThumb] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const videos = siteData?.videos || [];

  const openAddModal = () => {
    setEditingVideo(null);
    setTitle('');
    setDescription('');
    setVideoUrl('');
    setThumbnailUrl('');
    setCategory('Showroom Tour');
    setIsPublished(true);
    setIsFeatured(false);
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsModalOpen(true);
  };

  const openEditModal = (video: VideoItem) => {
    setEditingVideo(video);
    setTitle(video.title);
    setDescription(video.description || '');
    setVideoUrl(video.videoUrl);
    setThumbnailUrl(video.thumbnailUrl || '');
    setCategory(video.category || 'Showroom Tour');
    setIsPublished(video.isPublished);
    setIsFeatured(video.isFeatured || false);
    setErrorMsg(null);
    setSuccessMsg(null);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingVideo(null);
  };

  // Video File Upload Handler
  const handleVideoFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 80 * 1024 * 1024) {
      setErrorMsg('Video file is larger than 80MB. Please upload a smaller video or paste a YouTube/Vimeo link.');
      return;
    }

    setIsUploadingVideo(true);
    setErrorMsg(null);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result as string;
        const uploadedUrl = await uploadImage(base64Data, file.name);
        setVideoUrl(uploadedUrl);
        setIsUploadingVideo(false);
        setSuccessMsg('Video uploaded successfully!');
      };
      reader.onerror = () => {
        setErrorMsg('Failed to read video file.');
        setIsUploadingVideo(false);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setErrorMsg(err.message || 'Video upload failed.');
      setIsUploadingVideo(false);
    }
  };

  // Thumbnail File Upload Handler
  const handleThumbFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploadingThumb(true);
    setErrorMsg(null);

    try {
      const reader = new FileReader();
      reader.onload = async () => {
        const base64Data = reader.result as string;
        const uploadedUrl = await uploadImage(base64Data, file.name);
        setThumbnailUrl(uploadedUrl);
        setIsUploadingThumb(false);
      };
      reader.onerror = () => {
        setErrorMsg('Failed to read thumbnail file.');
        setIsUploadingThumb(false);
      };
      reader.readAsDataURL(file);
    } catch (err: any) {
      setErrorMsg(err.message || 'Thumbnail upload failed.');
      setIsUploadingThumb(false);
    }
  };

  // Save / Update Handler
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !videoUrl.trim()) {
      setErrorMsg('Video title and video URL or file are required.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg(null);

    try {
      const payload = {
        title,
        description,
        videoUrl,
        thumbnailUrl,
        category,
        isPublished,
        isFeatured,
      };

      if (editingVideo) {
        await updateVideo(editingVideo.id, payload);
      } else {
        await createVideo(payload);
      }

      await refreshData();
      closeModal();
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to save video.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Toggle Publish Status
  const handleTogglePublish = async (video: VideoItem) => {
    try {
      await updateVideo(video.id, { isPublished: !video.isPublished });
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to update video status');
    }
  };

  // Delete Video
  const handleDelete = async (id: string) => {
    if (!window.confirm('Are you sure you want to permanently delete this video?')) return;

    try {
      await deleteVideo(id);
      await refreshData();
    } catch (err: any) {
      alert(err.message || 'Failed to delete video');
    }
  };

  return (
    <div className="space-y-8 font-sans">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-[#C89B3C]/20">
        <div>
          <div className="flex items-center gap-2">
            <Film className="w-6 h-6 text-[#C89B3C]" />
            <h1 className="font-heading text-2xl font-bold text-[#2C1B13]">
              Showroom Videos Manager
            </h1>
          </div>
          <p className="text-xs text-[#2C1B13]/70 mt-1">
            Upload showroom video tours, custom crafting clips, or paste YouTube/Vimeo links for website visitors.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="px-5 py-2.5 rounded-xl bg-[#C89B3C] hover:bg-[#B58A2B] text-[#2C1B13] font-bold text-xs flex items-center gap-2 shadow-md transition-colors shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Video</span>
        </button>
      </div>

      {/* Videos List Grid */}
      {videos.length === 0 ? (
        <div className="p-12 text-center bg-white rounded-2xl border-2 border-dashed border-[#C89B3C]/30 space-y-4">
          <Film className="w-12 h-12 text-[#C89B3C] mx-auto opacity-50" />
          <h3 className="font-heading text-lg font-bold text-[#2C1B13]">No Videos Uploaded Yet</h3>
          <p className="text-xs text-[#2C1B13]/70 max-w-md mx-auto">
            Click the button above to upload a video file (MP4/WebM) or paste a YouTube link to showcase your furniture showroom to visitors.
          </p>
          <button
            onClick={openAddModal}
            className="px-4 py-2 rounded-xl bg-[#C89B3C] text-[#2C1B13] font-bold text-xs inline-flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            <span>Upload First Video</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((vid) => (
            <div
              key={vid.id}
              className="bg-white rounded-2xl border border-[#C89B3C]/30 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video bg-[#1E120C] overflow-hidden group">
                {vid.thumbnailUrl ? (
                  <img
                    src={vid.thumbnailUrl}
                    alt={vid.title}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-[#C89B3C]/60 bg-[#2C1B13]">
                    <Film className="w-10 h-10" />
                  </div>
                )}

                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-12 rounded-full bg-[#C89B3C] text-[#2C1B13] flex items-center justify-center shadow-lg">
                    <Play className="w-6 h-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Category Badge */}
                <span className="absolute top-2 left-2 px-2.5 py-1 rounded-full bg-[#2C1B13]/90 text-[#D9B96A] text-[10px] font-bold uppercase tracking-wider">
                  {vid.category || 'Showroom'}
                </span>

                {/* Published Indicator */}
                <span
                  className={`absolute top-2 right-2 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    vid.isPublished ? 'bg-emerald-600 text-white' : 'bg-amber-600 text-white'
                  }`}
                >
                  {vid.isPublished ? 'Published' : 'Draft'}
                </span>
              </div>

              {/* Body Content */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                <div>
                  <h3 className="font-heading font-bold text-sm text-[#2C1B13] line-clamp-2">
                    {vid.title}
                  </h3>
                  {vid.description && (
                    <p className="text-xs text-[#2C1B13]/70 mt-1 line-clamp-2">
                      {vid.description}
                    </p>
                  )}
                </div>

                {/* Video URL snippet */}
                <div className="text-[11px] text-[#2C1B13]/60 truncate font-mono bg-[#F8F5EF] p-1.5 rounded-lg border border-[#C89B3C]/20">
                  {vid.videoUrl}
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-[#C89B3C]/20 flex items-center justify-between">
                  <button
                    onClick={() => handleTogglePublish(vid)}
                    className={`text-xs font-bold flex items-center gap-1.5 px-2.5 py-1 rounded-lg transition-colors ${
                      vid.isPublished
                        ? 'text-emerald-700 bg-emerald-50 hover:bg-emerald-100'
                        : 'text-amber-700 bg-amber-50 hover:bg-amber-100'
                    }`}
                  >
                    {vid.isPublished ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                    <span>{vid.isPublished ? 'Visible' : 'Hidden'}</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => openEditModal(vid)}
                      className="p-1.5 rounded-lg text-[#2C1B13] hover:bg-[#F8F5EF] hover:text-[#C89B3C] transition-colors"
                      title="Edit Video"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(vid.id)}
                      className="p-1.5 rounded-lg text-red-600 hover:bg-red-50 transition-colors"
                      title="Delete Video"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add / Edit Video Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
          <div className="bg-white rounded-2xl border-2 border-[#C89B3C] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-[#C89B3C]/30">
              <div className="flex items-center gap-2">
                <Film className="w-5 h-5 text-[#C89B3C]" />
                <h2 className="font-heading text-lg font-bold text-[#2C1B13]">
                  {editingVideo ? 'Edit Showroom Video' : 'Add Showroom Video'}
                </h2>
              </div>
              <button
                onClick={closeModal}
                className="p-1 rounded-lg text-[#2C1B13]/60 hover:text-[#2C1B13] hover:bg-[#F8F5EF]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {errorMsg && (
              <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {successMsg && (
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
                <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>{successMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Title */}
              <div>
                <label className="block text-xs font-bold text-[#2C1B13] mb-1.5 uppercase tracking-wider">
                  Video Title <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grand Showroom Tour & Royal Teakwood Sofa Set"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#C89B3C]/40 focus:border-[#C89B3C] focus:ring-2 focus:ring-[#C89B3C]/20 text-xs font-medium text-[#2C1B13] bg-[#F8F5EF]/50"
                />
              </div>

              {/* Description */}
              <div>
                <label className="block text-xs font-bold text-[#2C1B13] mb-1.5 uppercase tracking-wider">
                  Video Description
                </label>
                <textarea
                  rows={2}
                  placeholder="Brief summary of what website visitors will see in this video..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#C89B3C]/40 focus:border-[#C89B3C] focus:ring-2 focus:ring-[#C89B3C]/20 text-xs font-medium text-[#2C1B13] bg-[#F8F5EF]/50"
                />
              </div>

              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-[#2C1B13] mb-1.5 uppercase tracking-wider">
                  Category Tag
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-[#C89B3C]/40 focus:border-[#C89B3C] text-xs font-medium text-[#2C1B13] bg-[#F8F5EF]/50"
                >
                  <option value="Showroom Tour">Showroom Tour</option>
                  <option value="Custom Handcrafting">Custom Handcrafting</option>
                  <option value="Sofa Collection">Sofa Collection</option>
                  <option value="Bed Collection">Bed Collection</option>
                  <option value="Customer Delivery">Customer Delivery</option>
                  <option value="Client Feedback">Client Feedback</option>
                </select>
              </div>

              {/* Video Source Option (File Upload OR Link) */}
              <div className="p-4 rounded-xl bg-[#F8F5EF] border border-[#C89B3C]/30 space-y-3">
                <label className="block text-xs font-bold text-[#2C1B13] uppercase tracking-wider">
                  Video Source <span className="text-red-500">*</span>
                </label>

                <div className="space-y-3">
                  {/* File Upload input */}
                  <div>
                    <label className="text-xs font-semibold text-[#2C1B13]/80 mb-1 flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#C89B3C]" />
                      <span>Option A: Upload Video File (MP4, WebM, MOV)</span>
                    </label>
                    <input
                      type="file"
                      accept="video/mp4,video/webm,video/quicktime,video/*"
                      onChange={handleVideoFileUpload}
                      disabled={isUploadingVideo}
                      className="w-full text-xs text-[#2C1B13]/80 file:mr-3 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-[#C89B3C] file:text-[#2C1B13] hover:file:bg-[#B58A2B] cursor-pointer"
                    />
                    {isUploadingVideo && (
                      <p className="text-[11px] text-[#C89B3C] font-semibold mt-1 animate-pulse">
                        Uploading video file, please wait...
                      </p>
                    )}
                  </div>

                  <div className="text-center text-[11px] font-bold text-[#2C1B13]/40 uppercase tracking-widest">
                    — OR —
                  </div>

                  {/* URL input */}
                  <div>
                    <label className="text-xs font-semibold text-[#2C1B13]/80 mb-1 flex items-center gap-1.5">
                      <Link className="w-3.5 h-3.5 text-[#C89B3C]" />
                      <span>Option B: Paste Video URL (YouTube, Vimeo, or Direct MP4 Link)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="https://www.youtube.com/watch?v=... or https://example.com/video.mp4"
                      value={videoUrl}
                      onChange={(e) => setVideoUrl(e.target.value)}
                      className="w-full px-4 py-2 rounded-xl border border-[#C89B3C]/40 focus:border-[#C89B3C] text-xs font-mono text-[#2C1B13] bg-white"
                    />
                  </div>
                </div>
              </div>

              {/* Cover Thumbnail Image Option */}
              <div>
                <label className="block text-xs font-bold text-[#2C1B13] mb-1.5 uppercase tracking-wider">
                  Cover Thumbnail Image (Optional)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="text"
                    placeholder="https://images.unsplash.com/... or upload thumbnail"
                    value={thumbnailUrl}
                    onChange={(e) => setThumbnailUrl(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl border border-[#C89B3C]/40 focus:border-[#C89B3C] text-xs font-medium text-[#2C1B13] bg-[#F8F5EF]/50"
                  />
                  <label className="px-4 py-2.5 rounded-xl bg-[#2C1B13] text-[#D9B96A] text-xs font-bold hover:bg-[#4A2C1A] cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5 inline mr-1" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleThumbFileUpload}
                      className="hidden"
                      disabled={isUploadingThumb}
                    />
                  </label>
                </div>
                {isUploadingThumb && (
                  <p className="text-[11px] text-[#C89B3C] mt-1 animate-pulse">
                    Uploading thumbnail...
                  </p>
                )}
              </div>

              {/* Toggles */}
              <div className="pt-2 flex flex-wrap items-center gap-6">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isPublished}
                    onChange={(e) => setIsPublished(e.target.checked)}
                    className="w-4 h-4 rounded text-[#C89B3C] focus:ring-[#C89B3C]"
                  />
                  <span className="text-xs font-bold text-[#2C1B13]">
                    Publish to Website Visitors
                  </span>
                </label>

                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isFeatured}
                    onChange={(e) => setIsFeatured(e.target.checked)}
                    className="w-4 h-4 rounded text-[#C89B3C] focus:ring-[#C89B3C]"
                  />
                  <span className="text-xs font-bold text-[#2C1B13]">
                    Highlight as Featured
                  </span>
                </label>
              </div>

              {/* Buttons */}
              <div className="pt-4 border-t border-[#C89B3C]/20 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2.5 rounded-xl bg-[#F8F5EF] text-[#2C1B13] font-bold text-xs hover:bg-[#EFE6DA] transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || isUploadingVideo || isUploadingThumb}
                  className="px-6 py-2.5 rounded-xl bg-[#C89B3C] hover:bg-[#B58A2B] text-[#2C1B13] font-bold text-xs flex items-center gap-2 shadow-md transition-colors disabled:opacity-50"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>{isSubmitting ? 'Saving...' : editingVideo ? 'Save Changes' : 'Publish Video'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

    </div>
  );
};
