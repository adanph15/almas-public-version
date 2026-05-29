export const PavimentosFilters = () => {
  return (
    <div className="w-full bg-base-secondary border-b border-neutral-800 py-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
        {["Tipo", "Color", "Acabado", "Resistencia", "Precio"].map((filter) => (
          <button
            key={filter}
            className="text-sm text-[#CFCFCF] border border-neutral-700 rounded-md py-2 px-3 hover:border-accent transition"
          >
            {filter}
          </button>
        ))}
      </div>
    </div>
  );
};
