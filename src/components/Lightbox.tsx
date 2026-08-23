import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { allMediaIds } from "../content/site";

type LightboxContextValue = {
  activeId: string | null;
  toggle: (id: string) => void;
};

const LightboxContext = createContext<LightboxContextValue | null>(null);

export function LightboxProvider({
  children,
  ids: idsProp,
}: {
  children: ReactNode;
  ids?: readonly string[];
}) {
  const [activeId, setActiveId] = useState<string | null>(null);
  const ids = useMemo(
    () => (idsProp ? [...idsProp] : allMediaIds),
    [idsProp],
  );

  const toggle = useCallback((id: string) => {
    setActiveId((current) => (current === id ? null : id));
  }, []);

  useEffect(() => {
    document.body.classList.toggle("lightbox-open", Boolean(activeId));
    return () => document.body.classList.remove("lightbox-open");
  }, [activeId]);

  useEffect(() => {
    if (!activeId) return;

    function onKey(event: KeyboardEvent) {
      if (!activeId) return;
      const index = ids.indexOf(activeId);
      if (event.key === "Escape") {
        setActiveId(null);
      } else if (event.key === "ArrowRight") {
        setActiveId(ids[(index + 1) % ids.length]);
      } else if (event.key === "ArrowLeft") {
        setActiveId(ids[(index - 1 + ids.length) % ids.length]);
      }
    }

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeId, ids]);

  const value = useMemo(() => ({ activeId, toggle }), [activeId, toggle]);

  return (
    <LightboxContext.Provider value={value}>{children}</LightboxContext.Provider>
  );
}

export function useLightbox() {
  const value = useContext(LightboxContext);
  if (!value) {
    throw new Error("useLightbox must be used within LightboxProvider");
  }
  return value;
}
