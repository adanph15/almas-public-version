import { useEffect, useState } from "react";

export const useImagesLoaded = (sources: string[], enabled = true) => {
  const [imagesLoaded, setImagesLoaded] = useState(!enabled);
  const sourcesKey = sources.join("\u0000");

  useEffect(() => {
    if (!enabled) {
      setImagesLoaded(true);
      return;
    }

    setImagesLoaded(false);

    if (sources.length === 0) {
      setImagesLoaded(true);
      return;
    }

    let cancelled = false;
    let remaining = sources.length;

    const markAsLoaded = () => {
      remaining -= 1;

      if (remaining === 0 && !cancelled) {
        setImagesLoaded(true);
      }
    };

    const images = sources.map((source) => {
      const image = new Image();
      image.onload = markAsLoaded;
      image.onerror = markAsLoaded;
      image.src = source;
      return image;
    });

    return () => {
      cancelled = true;
      images.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [enabled, sourcesKey]);

  return imagesLoaded;
};
