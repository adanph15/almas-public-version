import { useState } from "react";

type FilterGroupProps = {
  title: string;
  options: string[];
  open: boolean;
  onToggle: () => void;
};

export default function FilterGroup({
                                      title,
                                      options,
                                      open,
                                      onToggle,
                                    }: FilterGroupProps) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggleOption = (option: string) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="border-b pb-3">
      {/* HEADER */}
      <button
        onClick={onToggle}
        className="w-full flex justify-between items-center py-2 text-sm font-medium"
      >
        {title}
        <span className="text-gray-400">{open ? "−" : "+"}</span>
      </button>

      {/* OPTIONS */}
      {open && (
        <div className="pl-1 space-y-2 mt-2">
          {options.map((opt) => (
            <label key={opt} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={() => toggleOption(opt)}
              />
              {opt}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}