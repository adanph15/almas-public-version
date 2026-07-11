import { useState } from "react";
import { allProducts } from "@/data/productsData";
import ProductList from "../Category/components/ProductList/ProductList";

import {
  Menu,
  MenuButton,
  MenuItem,
  MenuItems,
} from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

export const Shop = () => {
  const categories = [
    "Todos",
    "pavimentos",
    "rodapies-perfiles",
    "paneles-decorativos",
    "jardines-verticales",
  ];

  const [selectedCategory, setSelectedCategory] = useState("Todos");
  const [sort, setSort] = useState<"low" | "high" | null>(null);

  // 🎯 Filtrar
  let filtered =
    selectedCategory === "Todos"
      ? allProducts
      : allProducts.filter((p) => p.category === selectedCategory);

  // 🎯 Ordenar
  if (sort === "low") {
    filtered = [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    filtered = [...filtered].sort((a, b) => b.price - a.price);
  }

  return (
    <div className="flex min-h-screen w-full flex-col overflow-hidden bg-stone-50 text-stone-900 transition-colors duration-300 dark:bg-[#0D0D0D] dark:text-stone-100">
      
      {/* HEADER */}
      <div className="p-4 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <h1 className="text-xl font-semibold">Shop</h1>

        <div className="flex gap-4 flex-wrap">
          
          {/* 🟤 DROPDOWN CATEGORÍAS */}
          <Menu as="div" className="relative">
            <MenuButton className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-[#1f1f1f] rounded-md hover:border-[#E3BE97]">
              {selectedCategory}
              <ChevronDownIcon className="size-4" />
            </MenuButton>

            <MenuItems className="absolute z-50 mt-2 w-48 rounded-md border border-stone-200 bg-white shadow-lg dark:border-[#1f1f1f] dark:bg-[#111]">
              {categories.map((cat) => (
                <MenuItem key={cat}>
                  <button
                    onClick={() => setSelectedCategory(cat)}
                    className={`w-full px-4 py-2 text-left text-sm hover:bg-stone-100 dark:hover:bg-[#1a1a1a] ${
                      selectedCategory === cat
                        ? "text-[#E3BE97]"
                        : "text-stone-700 dark:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                </MenuItem>
              ))}
            </MenuItems>
          </Menu>

          {/* ⚙️ DROPDOWN ORDENAR */}
          <Menu as="div" className="relative">
            <MenuButton className="flex items-center gap-2 px-4 py-2 bg-[#111] border border-[#1f1f1f] rounded-md hover:border-[#E3BE97]">
              Ordenar
              <ChevronDownIcon className="size-4" />
            </MenuButton>

            <MenuItems className="absolute z-50 mt-2 w-56 rounded-md border border-stone-200 bg-white shadow-lg dark:border-[#1f1f1f] dark:bg-[#111]">
              <MenuItem>
                <button
                  onClick={() => setSort("low")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-[#1a1a1a]"
                >
                  Precio: Bajo a Alto
                </button>
              </MenuItem>

              <MenuItem>
                <button
                  onClick={() => setSort("high")}
                  className="w-full text-left px-4 py-2 text-sm hover:bg-[#1a1a1a]"
                >
                  Precio: Alto a Bajo
                </button>
              </MenuItem>

              <MenuItem>
                <button
                  onClick={() => setSort(null)}
                  className="w-full px-4 py-2 text-left text-sm text-stone-400 hover:bg-stone-100 dark:text-gray-400 dark:hover:bg-[#1a1a1a]"
                >
                  Reset
                </button>
              </MenuItem>
            </MenuItems>
          </Menu>

        </div>
      </div>

      <div className="h-px bg-stone-200 dark:bg-gray-800" />

      {/* CONTENIDO */}
      <div className=" p-4">
        <ProductList products={filtered} />
      </div>
    </div>
  );
};