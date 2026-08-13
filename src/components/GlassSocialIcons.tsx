import React from 'react';
import { motion } from 'motion/react';
import { Youtube, Facebook, MessageCircle, Send, Instagram, Twitter, Phone, Navigation, ArrowUp } from 'lucide-react';

export interface GlassSocialIconProps {
  platform: 'youtube' | 'facebook' | 'whatsapp' | 'telegram' | 'instagram' | 'twitter' | 'phone' | 'directions' | 'scrollTop';
  href?: string;
  onClick?: (e: React.MouseEvent) => void;
  size?: 'sm' | 'md' | 'lg';
  label?: string;
  showLabel?: boolean;
}

const CONFIGS = {
  youtube: {
    icon: Youtube,
    colorClass: 'text-[#FF0000]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(255,0,0,0.2)] hover:shadow-[0_12px_28px_rgba(255,0,0,0.4)]',
    glowColor: 'bg-red-400/20',
    name: 'YouTube',
  },
  facebook: {
    icon: Facebook,
    colorClass: 'text-[#1877F2]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(24,119,242,0.2)] hover:shadow-[0_12px_28px_rgba(24,119,242,0.4)]',
    glowColor: 'bg-blue-400/20',
    name: 'Facebook',
  },
  whatsapp: {
    icon: MessageCircle,
    colorClass: 'text-[#25D366]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:shadow-[0_12px_28px_rgba(37,211,102,0.4)]',
    glowColor: 'bg-emerald-400/20',
    name: 'WhatsApp',
  },
  telegram: {
    icon: Send,
    colorClass: 'text-[#0088CC]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(0,136,204,0.2)] hover:shadow-[0_12px_28px_rgba(0,136,204,0.4)]',
    glowColor: 'bg-sky-400/20',
    name: 'Telegram',
  },
  instagram: {
    icon: Instagram,
    colorClass: 'text-[#E4405F]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(228,64,95,0.2)] hover:shadow-[0_12px_28px_rgba(228,64,95,0.4)]',
    glowColor: 'bg-pink-400/20',
    name: 'Instagram',
  },
  twitter: {
    icon: Twitter,
    colorClass: 'text-[#1DA1F2]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(29,161,242,0.2)] hover:shadow-[0_12px_28px_rgba(29,161,242,0.4)]',
    glowColor: 'bg-cyan-400/20',
    name: 'Twitter',
  },
  phone: {
    icon: Phone,
    colorClass: 'text-[#2C1B13]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(44,27,19,0.2)] hover:shadow-[0_12px_28px_rgba(200,155,60,0.4)]',
    glowColor: 'bg-amber-400/20',
    name: 'Phone Call',
  },
  directions: {
    icon: Navigation,
    colorClass: 'text-[#C89B3C]',
    bgGlass: 'bg-white/85 hover:bg-white border-white/90 shadow-[0_8px_20px_rgba(200,155,60,0.2)] hover:shadow-[0_12px_28px_rgba(200,155,60,0.4)]',
    glowColor: 'bg-yellow-400/20',
    name: 'Directions',
  },
  scrollTop: {
    icon: ArrowUp,
    colorClass: 'text-[#C89B3C]',
    bgGlass: 'bg-white/90 hover:bg-white border-white shadow-[0_10px_25px_rgba(200,155,60,0.3)] hover:shadow-[0_15px_35px_rgba(200,155,60,0.5)]',
    glowColor: 'bg-[#C89B3C]/30',
    name: 'Scroll To Top',
  },
};

export const GlassSocialIcon: React.FC<GlassSocialIconProps> = ({
  platform,
  href,
  onClick,
  size = 'md',
  label,
  showLabel = false,
}) => {
  const config = CONFIGS[platform];
  if (!config) return null;

  const Icon = config.icon;

  const sizeClasses = {
    sm: 'w-10 h-10 p-2 rounded-2xl',
    md: 'w-12 h-12 p-2.5 rounded-2xl',
    lg: 'w-14 h-14 p-3 rounded-3xl',
  };

  const iconSizes = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const handleClick = (e: React.MouseEvent) => {
    if (onClick) {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <motion.a
      href={href || '#'}
      onClick={handleClick}
      target={href && (href.startsWith('http') || href.startsWith('https')) ? '_blank' : '_self'}
      rel={href && (href.startsWith('http') || href.startsWith('https')) ? 'noopener noreferrer' : undefined}
      whileHover={{ y: -8, scale: 1.18, rotate: platform === 'scrollTop' ? 0 : 4 }}
      whileTap={{ scale: 0.85, y: -2 }}
      transition={{ type: 'spring', stiffness: 700, damping: 15, mass: 0.4 }}
      className={`relative inline-flex items-center justify-center font-bold border-2 backdrop-blur-2xl transition-all duration-150 group cursor-pointer ${config.bgGlass} ${sizeClasses[size]}`}
      aria-label={label || config.name}
    >
      {/* Top Bright White Glass Shine Edge */}
      <div className="absolute top-0 left-0 right-0 h-1/2 rounded-t-2xl bg-gradient-to-b from-white via-white/60 to-transparent pointer-events-none opacity-90 group-hover:opacity-100 transition-opacity" />

      {/* Outer Soft Color Glow on Hover */}
      <div className={`absolute inset-0 rounded-2xl ${config.glowColor} opacity-0 group-hover:opacity-100 transition-opacity duration-150 blur-lg pointer-events-none`} />

      {/* Animated Arrow indicator for Scroll to top */}
      {platform === 'scrollTop' ? (
        <motion.div
          animate={{ y: [2, -2, 2] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
          className="relative z-10"
        >
          <Icon className={`${iconSizes[size]} ${config.colorClass} stroke-[2.5] drop-shadow-sm transition-transform duration-150 group-hover:scale-125`} />
        </motion.div>
      ) : (
        <Icon className={`${iconSizes[size]} ${config.colorClass} relative z-10 drop-shadow-sm transition-transform duration-150 group-hover:scale-125 group-hover:rotate-6`} />
      )}

      {showLabel && (
        <span className="ml-2 text-xs font-bold text-[#2C1B13] relative z-10">
          {label || config.name}
        </span>
      )}
    </motion.a>
  );
};

