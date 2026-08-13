import React, { useState, useRef } from 'react';
import { useSite } from '../context/SiteContext';
import { VideoItem } from '../types';
import { Play, Pause, X, Film, PhoneCall } from 'lucide-react';

interface SingleVideoCardProps {
  video: VideoItem;
  onOpenModal: (vid: VideoItem) => void;
}

const SingleVideoCard: React.FC<SingleVideoCardProps> = ({ video, onOpenModal }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const isDirect = (url: string) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.ogg') || lower.startsWith('/uploads/');
  };

  const togglePlay = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isDirect(video.videoUrl) && videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().then(() => setIsPlaying(true)).catch(() => {});
      }
    } else {
      onOpenModal(video);
    }
  };

  return (
    <div className="animated-video-card-wrapper group">
      <div className="animated-video-card-content flex flex-col h-full bg-black rounded-2xl overflow-hidden relative">
        <div className="relative aspect-video w-full bg-black overflow-hidden flex items-center justify-center">
          {isDirect(video.videoUrl) ? (
            <video
              ref={videoRef}
              src={video.videoUrl}
              poster={video.thumbnailUrl}
              playsInline
              loop
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              className="w-full h-full object-cover"
            />
          ) : (
            video.thumbnailUrl ? (
              <img
                src={video.thumbnailUrl}
                alt=""
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-full h-full bg-[#2C1B13] flex items-center justify-center">
                <Film className="w-12 h-12 text-[#C89B3C]/50" />
              </div>
            )
          )}

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-black/20 pointer-events-none" />

          {/* Play/Pause Button Only - No Captions */}
          <button
            type="button"
            onClick={togglePlay}
            className="absolute inset-0 flex items-center justify-center z-10 group/btn"
            aria-label={isPlaying ? 'Pause Video' : 'Play Video'}
          >
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C89B3C] hover:bg-[#D9B96A] text-[#2C1B13] flex items-center justify-center shadow-2xl transition-all duration-300 transform group-hover/btn:scale-110 animated-border-glow cursor-pointer">
              {isPlaying ? (
                <Pause className="w-8 h-8 sm:w-10 sm:h-10 fill-current" />
              ) : (
                <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current translate-x-0.5" />
              )}
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};

export const VideosSection: React.FC = () => {
  const { siteData, setIsEnquiryModalOpen } = useSite();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [activeVideoModal, setActiveVideoModal] = useState<VideoItem | null>(null);
  const [modalIsPlaying, setModalIsPlaying] = useState(true);
  const modalVideoRef = useRef<HTMLVideoElement | null>(null);

  const videos = siteData?.videos || [];

  if (videos.length === 0) {
    return null;
  }

  const categories = ['All', ...Array.from(new Set(videos.map((v) => v.category).filter(Boolean)))];

  const filteredVideos = activeCategory === 'All'
    ? videos
    : videos.filter((v) => v.category === activeCategory);

  const getEmbedUrl = (url: string) => {
    if (!url) return '';
    
    if (url.includes('youtube.com/watch')) {
      const videoId = new URLSearchParams(new URL(url).search).get('v');
      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : url;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : url;
    }
    if (url.includes('youtube.com/shorts/')) {
      const videoId = url.split('youtube.com/shorts/')[1]?.split('?')[0];
      return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0` : url;
    }
    if (url.includes('vimeo.com/')) {
      const videoId = url.split('vimeo.com/')[1]?.split('?')[0];
      return videoId ? `https://player.vimeo.com/video/${videoId}?autoplay=1` : url;
    }

    return url;
  };

  const isDirectVideoFile = (url: string) => {
    if (!url) return false;
    const lower = url.toLowerCase();
    return lower.endsWith('.mp4') || lower.endsWith('.webm') || lower.endsWith('.ogg') || lower.startsWith('/uploads/');
  };

  const toggleModalPlayPause = () => {
    if (modalVideoRef.current) {
      if (modalIsPlaying) {
        modalVideoRef.current.pause();
        setModalIsPlaying(false);
      } else {
        modalVideoRef.current.play().then(() => setModalIsPlaying(true)).catch(() => {});
      }
    }
  };

  return (
    <section id="videos" className="py-16 sm:py-20 bg-[#1E120C] text-white relative overflow-hidden border-y-2 border-[#C89B3C]/30">
      
      {/* Ambient Lighting */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#C89B3C]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#8B5E14]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#2C1B13] border border-[#C89B3C]/40 text-[#D9B96A] text-xs font-bold uppercase tracking-wider mb-3 shadow-md">
            <Film className="w-4 h-4 text-[#C89B3C]" />
            <span>Showroom Videos</span>
          </div>

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#EFE6DA] tracking-tight leading-tight">
            Showroom <span className="text-[#C89B3C] italic">Video Gallery</span>
          </h2>
        </div>

        {/* Category Filter Pills */}
        {categories.length > 1 && (
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-[#C89B3C] text-[#2C1B13] shadow-lg shadow-[#C89B3C]/20 scale-105'
                      : 'bg-[#2C1B13] text-[#EFE6DA]/70 border border-[#C89B3C]/20 hover:border-[#C89B3C] hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        {/* Video Cards Grid with Animated Gold Border */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVideos.map((vid) => (
            <SingleVideoCard
              key={vid.id}
              video={vid}
              onOpenModal={(videoToOpen) => {
                setActiveVideoModal(videoToOpen);
                setModalIsPlaying(true);
              }}
            />
          ))}
        </div>

      </div>

      {/* Lightbox Video Modal with Animated Gold Border */}
      {activeVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/90 backdrop-blur-md animate-fadeIn">
          
          <div className="relative w-full max-w-4xl flex flex-col items-center">
            
            {/* Modal Close Button */}
            <button
              onClick={() => setActiveVideoModal(null)}
              className="absolute -top-12 right-0 p-2 bg-[#C89B3C] hover:bg-[#D9B96A] text-[#2C1B13] rounded-full transition-colors z-20 shadow-lg"
              title="Close Video"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Video Player Container */}
            <div className="animated-video-card-wrapper p-1 sm:p-1.5 w-full">
              <div className="animated-video-card-content bg-black rounded-2xl overflow-hidden relative">
                
                <div className="relative aspect-video w-full bg-black flex items-center justify-center">
                  {isDirectVideoFile(activeVideoModal.videoUrl) ? (
                    <>
                      <video
                        ref={modalVideoRef}
                        src={activeVideoModal.videoUrl}
                        autoPlay
                        loop
                        playsInline
                        onPlay={() => setModalIsPlaying(true)}
                        onPause={() => setModalIsPlaying(false)}
                        className="w-full h-full object-contain"
                      />
                      
                      {/* Central Overlay Play/Pause Button */}
                      <button
                        type="button"
                        onClick={toggleModalPlayPause}
                        className="absolute inset-0 flex items-center justify-center z-10 group/modalBtn"
                        aria-label={modalIsPlaying ? 'Pause Video' : 'Play Video'}
                      >
                        <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C89B3C] hover:bg-[#D9B96A] text-[#2C1B13] flex items-center justify-center shadow-2xl transition-all duration-300 transform group-hover/modalBtn:scale-110 animated-border-glow">
                          {modalIsPlaying ? (
                            <Pause className="w-8 h-8 sm:w-10 sm:h-10 fill-current" />
                          ) : (
                            <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current translate-x-0.5" />
                          )}
                        </div>
                      </button>
                    </>
                  ) : (
                    <iframe
                      src={getEmbedUrl(activeVideoModal.videoUrl)}
                      title="Showroom Video"
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  )}
                </div>

                {/* Footer Controls Bar with Play/Pause and Inquiry button only */}
                <div className="p-4 bg-[#21130D] border-t border-[#C89B3C]/30 flex items-center justify-between">
                  {isDirectVideoFile(activeVideoModal.videoUrl) ? (
                    <button
                      type="button"
                      onClick={toggleModalPlayPause}
                      className="px-5 py-2.5 rounded-xl bg-[#2C1B13] border border-[#C89B3C]/40 text-[#D9B96A] text-xs font-bold flex items-center gap-2 hover:bg-[#4A2C1A] transition-colors"
                    >
                      {modalIsPlaying ? (
                        <>
                          <Pause className="w-4 h-4 fill-current" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-current" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                  ) : <div />}

                  <button
                    onClick={() => {
                      setActiveVideoModal(null);
                      setIsEnquiryModalOpen(true);
                    }}
                    className="ml-auto px-5 py-2.5 rounded-xl bg-[#C89B3C] hover:bg-[#D9B96A] text-[#2C1B13] font-bold text-xs flex items-center gap-2 shrink-0 shadow-lg transition-colors"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Inquire Now</span>
                  </button>
                </div>

              </div>
            </div>

          </div>

        </div>
      )}

    </section>
  );
};
