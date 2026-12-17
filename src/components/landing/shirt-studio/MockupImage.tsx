import { useEffect, useRef, useState, type ImgHTMLAttributes } from "react";

/** Retry temporary asset delivery failures without replacing the user's photo. */
export function MockupImage({ src, onLoad, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [attempt, setAttempt] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setAttempt(0);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [src]);
  const url = attempt && src ? `${src}${src.includes("?") ? "&" : "?"}retry=${attempt}` : src;
  return <img {...props} src={url} onLoad={onLoad} onError={() => {
    if (attempt >= 3) return;
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAttempt(n => n + 1), 600 * (attempt + 1));
  }} />;
}