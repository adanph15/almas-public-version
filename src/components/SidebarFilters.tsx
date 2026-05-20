import { useState } from "react";
import FilterGroup from "./FilterGroup";

type OpenState = {
  watches: boolean;
  electronics: boolean;
  fashion: boolean;
  furniture: boolean;
};

export default function SidebarFilters() {
  const [open, setOpen] = useState<OpenState>({
    watches: true,
    electronics: false,
    fashion: false,
    furniture: false,
  });

  const toggle = (key: keyof OpenState) => {
    setOpen((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <aside className="w-64 space-y-4">
      <h2 className="text-xs font-semibold text-gray-500 uppercase">
        Filter
      </h2>

      <input
        placeholder="Search lots..."
        className="w-full border rounded-lg px-3 py-2 text-sm"
      />

      <FilterGroup
        title="Watches"
        open={open.watches}
        onToggle={() => toggle("watches")}
        options={["Rolex", "Omega", "Patek Philippe", "Tag Heuer", "Cartier"]}
      />

      <FilterGroup
        title="Electronics"
        open={open.electronics}
        onToggle={() => toggle("electronics")}
        options={["Cameras", "Audio", "Computers", "Smartphones"]}
      />

      <FilterGroup
        title="Fashion"
        open={open.fashion}
        onToggle={() => toggle("fashion")}
        options={["Handbags", "Shoes", "Accessories", "Clothing"]}
      />

      <FilterGroup
        title="Furniture"
        open={open.furniture}
        onToggle={() => toggle("furniture")}
        options={["Sofas", "Chairs", "Tables"]}
      />
    </aside>
  );
}