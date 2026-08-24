import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

const STORAGE_KEY = "portfolio-bg-music";
const AUDIO_SRC = "/audio/bg-loop.mp3";
const VOLUME = 0.32;

type BackgroundMusicContextValue = {
  playing: boolean;
  toggle: () => void;
};

const BackgroundMusicContext = createContext<BackgroundMusicContextValue>({
  playing: false,
  toggle: () => undefined,
});

export function useBackgroundMusic() {
  return useContext(BackgroundMusicContext);
}

function wantsMusicOn() {
  return localStorage.getItem(STORAGE_KEY) !== "off";
}

export function BackgroundMusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(AUDIO_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = VOLUME;
    audioRef.current = audio;

    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    let unlockListeners: Array<keyof WindowEventMap> = [];

    const removeUnlock = () => {
      for (const type of unlockListeners) {
        window.removeEventListener(type, tryStart, true);
      }
      unlockListeners = [];
    };

    const tryStart = () => {
      if (!wantsMusicOn() || !audio.paused) {
        removeUnlock();
        return;
      }
      void audio
        .play()
        .then(() => {
          localStorage.setItem(STORAGE_KEY, "on");
          removeUnlock();
        })
        .catch(() => {
          // Still blocked — keep unlock listeners.
        });
    };

    const armUnlock = () => {
      unlockListeners = ["pointerdown", "keydown", "touchstart"];
      for (const type of unlockListeners) {
        window.addEventListener(type, tryStart, true);
      }
    };

    if (wantsMusicOn()) {
      localStorage.setItem(STORAGE_KEY, "on");
      void audio.play().then(removeUnlock).catch(armUnlock);
    }

    return () => {
      removeUnlock();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void audio.play().then(() => {
        localStorage.setItem(STORAGE_KEY, "on");
      });
    } else {
      audio.pause();
      localStorage.setItem(STORAGE_KEY, "off");
    }
  }, []);

  return (
    <BackgroundMusicContext.Provider value={{ playing, toggle }}>
      {children}
    </BackgroundMusicContext.Provider>
  );
}
