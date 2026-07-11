import React, { useRef, useState, useEffect } from "react";

type TooltipProps = {
  tooltipText: string;
  children: React.ReactNode;
  position?: "top" | "bottom";
};

const Tooltip = ({ tooltipText, children, position = "top" }: TooltipProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [align, setAlign] = useState<"center" | "left" | "right">("center");

  useEffect(() => {
    const handlePosition = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();

      const overflowRight = rect.right > window.innerWidth;
      const overflowLeft = rect.left < 0;

      if (overflowRight) {
        setAlign("right");
      } else if (overflowLeft) {
        setAlign("left");
      } else {
        setAlign("center");
      }
    };

    handlePosition();
    window.addEventListener("resize", handlePosition);
    return () => window.removeEventListener("resize", handlePosition);
  }, []);

  const isTop = position === "top";

  const positionY = isTop
    ? "bottom-full mb-3"
    : "top-full mt-3";

  const alignClasses = {
    center: "left-1/2 -translate-x-1/2",
    right: "right-0",
    left: "left-0",
  };

  const arrowAlignClasses = {
    center: "left-1/2 -translate-x-1/2",
    right: "right-2",
    left: "left-4",
  };

  return (
    <div className="relative inline-block group">
      {children}
      <div
        ref={ref}
        className={`
          pointer-events-none absolute
          invisible opacity-0 group-hover:visible group-hover:opacity-100
          ${positionY}
          ${alignClasses[align]}
          max-w-120
          transition-all duration-300
        `}
      >
        <div className="relative p-4 w-76 bg-[#1A1A1A] border border-[#2A2A2A] rounded-xl shadow-lg">
          <p className="text-sm text-gray-300">{tooltipText}</p>

          <div
            className={`
              absolute w-3 h-3 bg-[#1A1A1A] border-t border-l border-[#2A2A2A]
              ${isTop ? "-bottom-1.5 rotate-45" : "-top-1.5 rotate-45"}
              ${arrowAlignClasses[align]}
            `}
          />
        </div>
      </div>
    </div>
  );
};

export default Tooltip;