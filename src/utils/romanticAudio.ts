export interface RomanticTrack {
  id: string;
  title: string;
  artist: string;
  youtubeId: string;
}

export const CURRENT_SONG: RomanticTrack = {
  id: 'on-my-mind',
  title: 'On My Mind',
  artist: 'BRYCE NOX',
  youtubeId: 'm0ovDILQhJw',
};

export const ROMANTIC_PLAYLIST: RomanticTrack[] = [CURRENT_SONG];

type PlaybackCallback = (isPlaying: boolean, track: RomanticTrack, volume: number) => void;

class RomanticAudioController {
  private isPlaying: boolean = false;
  private isMuted: boolean = false;
  private volume: number = 0.7;
  private initialVolume: number = 0.7;
  private listeners: PlaybackCallback[] = [];
  private playHandler: (() => void) | null = null;
  private pauseHandler: (() => void) | null = null;
  private volumeHandler: ((vol: number) => void) | null = null;
  private fadeIntervalId: ReturnType<typeof setInterval> | null = null;

  public registerHandlers(handlers: {
    play: () => void;
    pause: () => void;
    setVolume?: (vol: number) => void;
  }) {
    this.playHandler = handlers.play;
    this.pauseHandler = handlers.pause;
    if (handlers.setVolume) {
      this.volumeHandler = handlers.setVolume;
    }
  }

  public subscribe(cb: PlaybackCallback) {
    this.listeners.push(cb);
    cb(this.isPlaying, CURRENT_SONG, this.volume);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }

  private notify() {
    this.listeners.forEach((cb) => cb(this.isPlaying, CURRENT_SONG, this.volume));
  }

  public play(): void {
    this.clearFade();
    this.isPlaying = true;
    if (this.playHandler) {
      this.playHandler();
    }
    this.notify();
  }

  public pause(): void {
    this.clearFade();
    this.isPlaying = false;
    if (this.pauseHandler) {
      this.pauseHandler();
    }
    this.notify();
  }

  public toggle(): boolean {
    if (this.isPlaying) {
      this.pause();
    } else {
      if (this.volume <= 0.05) {
        this.setVolume(this.initialVolume || 0.7);
      }
      this.play();
    }
    return this.isPlaying;
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    return this.isMuted;
  }

  public setVolume(vol: number): void {
    this.volume = Math.max(0, Math.min(1, vol));
    if (vol > 0.05) {
      this.initialVolume = this.volume;
    }
    if (this.volumeHandler) {
      this.volumeHandler(this.volume);
    }
    this.notify();
  }

  public getVolume(): number {
    return this.volume;
  }

  public getIsPlaying(): boolean {
    return this.isPlaying;
  }

  public getIsMuted(): boolean {
    return this.isMuted;
  }

  public getCurrentTrack(): RomanticTrack {
    return CURRENT_SONG;
  }

  private clearFade() {
    if (this.fadeIntervalId) {
      clearInterval(this.fadeIntervalId);
      this.fadeIntervalId = null;
    }
  }

  /**
   * Slowly fades out the audio over durationMs (default 7 seconds),
   * smoothly reducing volume until 0, then gently pauses.
   */
  public fadeOut(durationMs: number = 7000, onComplete?: () => void): void {
    this.clearFade();

    if (!this.isPlaying || this.volume <= 0.01) {
      if (onComplete) onComplete();
      return;
    }

    const startVolume = this.volume;
    const stepInterval = 50; // Every 50ms
    const totalSteps = Math.max(1, Math.floor(durationMs / stepInterval));
    const volumeDecrement = startVolume / totalSteps;
    let currentStep = 0;

    this.fadeIntervalId = setInterval(() => {
      currentStep++;
      const newVol = Math.max(0, startVolume - volumeDecrement * currentStep);
      this.volume = newVol;

      if (this.volumeHandler) {
        this.volumeHandler(newVol);
      }
      this.notify();

      if (currentStep >= totalSteps || newVol <= 0.001) {
        this.clearFade();
        this.volume = 0;
        if (this.pauseHandler) {
          this.pauseHandler();
        }
        this.isPlaying = false;
        this.notify();
        if (onComplete) {
          onComplete();
        }
      }
    }, stepInterval);
  }

  /**
   * Restores volume to initial level (or specified volume) and optionally starts playback
   */
  public restoreVolume(targetVol?: number, startPlay: boolean = true): void {
    this.clearFade();
    const vol = targetVol !== undefined ? targetVol : this.initialVolume || 0.7;
    this.volume = vol;
    if (this.volumeHandler) {
      this.volumeHandler(vol);
    }
    if (startPlay) {
      this.play();
    } else {
      this.notify();
    }
  }
}

export const romanticAudio = new RomanticAudioController();
