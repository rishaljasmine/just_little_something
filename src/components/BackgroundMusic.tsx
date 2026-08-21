import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Music } from 'lucide-react';
import { romanticAudio, CURRENT_SONG } from '../utils/romanticAudio';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  stopVideo: () => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  loadVideoById: (videoId: string) => void;
  seekTo: (seconds: number, allowSeekAhead?: boolean) => void;
  getPlayerState: () => number;
}

declare global {
  interface Window {
    YT?: {
      Player: new (
        elementId: string | HTMLElement,
        options: {
          height?: string | number;
          width?: string | number;
          videoId?: string;
          playerVars?: {
            autoplay?: number;
            controls?: number;
            disablekb?: number;
            fs?: number;
            loop?: number;
            modestbranding?: number;
            playsinline?: number;
            rel?: number;
            enablejsapi?: number;
            origin?: string;
          };
          events?: {
            onReady?: (event: { target: YTPlayerInstance }) => void;
            onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
            onError?: (event: { data: number; target: YTPlayerInstance }) => void;
          };
        }
      ) => YTPlayerInstance;
    };
    onYouTubeIframeAPIReady?: () => void;
  }
}

export const BackgroundMusic: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const isYtReadyRef = useRef<boolean>(false);
  const volumeRef = useRef<number>(0.7);

  const triggerPlay = () => {
    if (ytPlayerRef.current && isYtReadyRef.current) {
      try {
        ytPlayerRef.current.setVolume(Math.round(volumeRef.current * 100));
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.playVideo();
        setIsPlaying(true);
      } catch {
        // Safe catch
      }
    }
  };

  const triggerPause = () => {
    if (ytPlayerRef.current && isYtReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
        setIsPlaying(false);
      } catch {
        // Safe catch
      }
    }
  };

  const triggerSetVolume = (newVol: number) => {
    volumeRef.current = newVol;
    if (ytPlayerRef.current && isYtReadyRef.current) {
      try {
        ytPlayerRef.current.setVolume(Math.round(newVol * 100));
      } catch {
        // Safe catch
      }
    }
  };

  // Connect romanticAudio controller to YouTube player and subscribe
  useEffect(() => {
    romanticAudio.registerHandlers({
      play: triggerPlay,
      pause: triggerPause,
      setVolume: triggerSetVolume,
    });

    const unsubscribe = romanticAudio.subscribe((playing, _track, vol) => {
      setIsPlaying(playing);
      volumeRef.current = vol;
    });

    return () => {
      unsubscribe();
    };
  }, []);

  // Initialize YouTube Iframe Player with immediate autoplay
  useEffect(() => {
    let isMounted = true;

    const startPlayingIfReady = () => {
      if (ytPlayerRef.current && isYtReadyRef.current) {
        try {
          ytPlayerRef.current.setVolume(Math.round(volumeRef.current * 100));
          ytPlayerRef.current.unMute();
          ytPlayerRef.current.playVideo();
          setIsPlaying(true);
        } catch {
          // Handled by user interaction fallback
        }
      }
    };

    const initYT = () => {
      if (!window.YT || !window.YT.Player) return;
      if (ytPlayerRef.current) return;

      const playerContainer = document.getElementById('youtube-bg-player');
      if (!playerContainer) return;

      try {
        ytPlayerRef.current = new window.YT.Player('youtube-bg-player', {
          height: '1',
          width: '1',
          videoId: CURRENT_SONG.youtubeId,
          playerVars: {
            autoplay: 1,
            controls: 0,
            disablekb: 1,
            fs: 0,
            loop: 1,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
          },
          events: {
            onReady: (e) => {
              if (!isMounted) return;
              isYtReadyRef.current = true;
              e.target.setVolume(Math.round(volumeRef.current * 100));
              e.target.unMute();
              try {
                e.target.playVideo();
                setIsPlaying(true);
              } catch {
                // Browser gesture required fallback
              }
            },
            onStateChange: (e) => {
              if (!isMounted) return;
              if (e.data === 1) {
                // PLAYING
                setIsPlaying(true);
              } else if (e.data === 2) {
                // PAUSED
                setIsPlaying(false);
              } else if (e.data === 0) {
                // ENDED (Loop seamlessly)
                e.target.seekTo(0);
                e.target.playVideo();
                setIsPlaying(true);
              }
            },
          },
        });
      } catch {
        // Safe catch
      }
    };

    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      if (firstScriptTag && firstScriptTag.parentNode) {
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      } else {
        document.head.appendChild(tag);
      }
      window.onYouTubeIframeAPIReady = () => {
        initYT();
      };
    } else {
      initYT();
    }

    // Interaction listeners: instantly unlock & play audio on any user gesture across the screen
    const handleFirstUserInteraction = () => {
      startPlayingIfReady();
    };

    window.addEventListener('click', handleFirstUserInteraction, { once: true, capture: true });
    window.addEventListener('touchstart', handleFirstUserInteraction, { once: true, capture: true });
    window.addEventListener('pointerdown', handleFirstUserInteraction, { once: true, capture: true });
    window.addEventListener('keydown', handleFirstUserInteraction, { once: true, capture: true });
    window.addEventListener('scroll', handleFirstUserInteraction, { once: true, capture: true });

    return () => {
      isMounted = false;
      window.removeEventListener('click', handleFirstUserInteraction, { capture: true });
      window.removeEventListener('touchstart', handleFirstUserInteraction, { capture: true });
      window.removeEventListener('pointerdown', handleFirstUserInteraction, { capture: true });
      window.removeEventListener('keydown', handleFirstUserInteraction, { capture: true });
      window.removeEventListener('scroll', handleFirstUserInteraction, { capture: true });
    };
  }, []);

  return (
    <>
      {/* Hidden YouTube Audio Player Container */}
      <div
        id="youtube-bg-player-wrap"
        className="fixed -top-96 -left-96 pointer-events-none opacity-0 select-none overflow-hidden w-1 h-1"
        aria-hidden="true"
      >
        <div id="youtube-bg-player" />
      </div>

      {/* Ambient Soundtrack Badge (Non-interactive default background music display) */}
      <div className="fixed top-5 right-5 sm:top-7 sm:right-8 z-50 select-none pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-xl bg-[#0F0C29]/80 border border-pink-400/30 shadow-[0_0_20px_rgba(244,114,182,0.2)]"
        >
          {/* Animated Equalizer Waveform */}
          <div className="flex items-end gap-[3px] h-3.5 w-3.5 justify-center">
            <motion.span
              animate={isPlaying ? { height: ['4px', '14px', '6px', '12px', '4px'] } : { height: '6px' }}
              transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[2px] bg-pink-400 rounded-full"
            />
            <motion.span
              animate={isPlaying ? { height: ['10px', '4px', '14px', '6px', '10px'] } : { height: '10px' }}
              transition={{ duration: 0.85, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
              className="w-[2px] bg-pink-300 rounded-full"
            />
            <motion.span
              animate={isPlaying ? { height: ['6px', '12px', '4px', '14px', '6px'] } : { height: '4px' }}
              transition={{ duration: 1.0, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              className="w-[2px] bg-purple-300 rounded-full"
            />
          </div>

          <Music className="w-3 h-3 text-pink-300/90 ml-0.5" />

          <span className="text-[11px] font-sans font-medium tracking-wider text-pink-100/90">
            {CURRENT_SONG.title}
          </span>
        </motion.div>
      </div>
    </>
  );
};
