// A looping video with a poster. It is only downloaded once it is asked to play.
import { useEffect, useRef } from 'react';

export default function Clip({ name, play, controls = false }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    if (play) video.play().catch(() => { /* the browser can refuse autoplay; the poster stays */ });
    else video.pause();
  }, [play]);
  return (
    <video ref={ref} className="clip__video" src={`/videos/${name}.mp4`} poster={`/videos/${name}.webp`}
      muted loop playsInline preload="none" controls={controls} aria-hidden={controls ? undefined : true} />
  );
}
