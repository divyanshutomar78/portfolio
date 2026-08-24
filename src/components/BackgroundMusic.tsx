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

    const preferred = localStorage.getItem(STORAGE_KEY) === "on";
    if (preferred) {
      void audio.play().catch(() => {
        // Browsers block unmuted autoplay until a user gesture.
        setPlaying(false);
      });
    }

    return () => {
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
