import { useEffect, useState } from "react";

export const useCountUp = (end: number, duration = 2000, start = 0, trigger = false) => {
  const [count, setCount] = useState(start);

  useEffect(() => {
    if (!trigger) return;

    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = currentTime - startTime;

      const progressRatio = Math.min(progress / duration, 1);
      const value = start + (end - start) * progressRatio;

      setCount(value);

      if (progress < duration) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [trigger, end, duration, start]);

  return count;
};