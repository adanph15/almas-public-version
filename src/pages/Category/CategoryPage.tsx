import { Suspense, lazy } from "react";
import { categoryData } from "../../data/categoryData";

const CategoryHero = lazy(() => import("./components/CategoryHero"));
const ProductList = lazy(() => import("./components/ProductList/ProductList"));
const CategoryInfo = lazy(() => import("./components/CategoryInfo"));

interface CategoryPageProps {
  category: string;
}


export const CategoryPage: React.FC<CategoryPageProps> = ({ category }) => {
  const data = categoryData[category];

  if (!data) return <h1>Categoría no encontrada</h1>;

//   if (data.heroTitle === "Pavimentos") {
//     const pavimentosFilters = [
//   {
//     id: "material",
//     label: "Material",
//     options: [
//       { label: "Cerámico", value: "ceramico" },
//       { label: "Porcelánico", value: "porcelanico" },
//       { label: "Laminado", value: "laminado" },
//       { label: "Vinílico", value: "vinilico" },
//     ],
//   },
//   {
//     id: "uso",
//     label: "Uso recomendado",
//     options: [
//       { label: "Interior", value: "interior" },
//       { label: "Exterior", value: "exterior" },
//       { label: "Alta resistencia", value: "alta_resistencia" },
//     ],
//   },
// ];

// const pavimentosProducts = [
//   {
//     id: "pav-001",
//     name: "Pavimento porcelánico cemento gris",
//     image: "/images/pavimentos/cemento-gris.jpg",
//     description:
//       "Pavimento porcelánico de alta resistencia, ideal para zonas de alto tránsito. Acabado cemento mate.",
//     price: 24.9,
//     badge: "Top ventas",
//   },
//   {
//     id: "pav-002",
//     name: "Laminado roble natural",
//     image: "/images/pavimentos/roble-natural.jpg",
//     description:
//       "Suelo laminado con textura madera, fácil instalación con sistema clic. Apto para uso doméstico intensivo.",
//     price: 18.5,
//   },
//   {
//     id: "pav-003",
//     name: "Vinílico SPC piedra blanca",
//     image: "/images/pavimentos/piedra-blanca.jpg",
//     description:
//       "Pavimento vinílico resistente al agua, ideal para cocinas y baños. Diseño piedra blanca moderna.",
//     price: 29.9,
//   },
// ];

//     return (
//       <CategoryPage2
//         title={data.ctaTitle}
//         subtitle={data.heroSubtitle}
//         filters={pavimentosFilters}
//         products={pavimentosProducts}
//       />
//     );
//   }

  return (
    <Suspense fallback={<CategorySkeleton />}>
        <CategoryHero
          title={data.heroTitle}
          subtitle={data.heroSubtitle}
          image={data.heroImage}
        />
        {/* <CategoryInfo
          title={data.infoTitle}
          description={data.infoDescription}
          paragraphs={data.infoParagraphs}
        /> */}
        <ProductList products={data.products} />
    </Suspense>
  );
};


const CategorySkeleton: React.FC = () => {
  return (
    <div className="skeleton">
      <div className="w-full relative border-b border-[#2A2A2A] pt-32 sm:pt-48 lg:pt-64"/>
      <div className="skeleton-grid"></div>
      <div className="skeleton-info"></div>
      <div className="skeleton-cta"></div>
    </div>
  );
};


type FilterOption = {
  label: string;
  value: string;
};

type Filter = {
  id: string;
  label: string;
  options: FilterOption[];
};

type Product = {
  id: string;
  name: string;
  image: string;
  description: string;
  price: number;
  badge?: string;
};

type CategoryPage2Props = {
  title: string;
  subtitle?: string;
  filters: Filter[];
  products: Product[];
};

const CategoryPage2: React.FC<CategoryPage2Props> = ({
  title,
  subtitle,
  filters,
  products,
}) => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header de categoría */}
      <section className="border-b bg-white">
        <div className="mx-auto max-w-6xl px-4 py-8">
          <h1 className="text-3xl font-semibold text-gray-900">{title}</h1>
          {subtitle && (
            <p className="mt-2 text-sm text-gray-600">{subtitle}</p>
          )}
        </div>
      </section>

      {/* Filtros + listado */}
      <main className="mx-auto max-w-6xl px-4 py-6 grid gap-6 lg:grid-cols-[260px,1fr]">
        {/* Sidebar filtros */}
        <aside className="space-y-6">
          <h2 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
            Filtros
          </h2>
          {filters.map((filter) => (
            <div key={filter.id} className="rounded-lg bg-white p-4 shadow-sm">
              <p className="text-sm font-medium text-gray-900 mb-2">
                {filter.label}
              </p>
              <div className="space-y-1">
                {filter.options.map((opt) => (
                  <label
                    key={opt.value}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <input
                      type="checkbox"
                      className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                    />
                    {opt.label}
                  </label>
                ))}
              </div>
            </div>
          ))}
        </aside>

        {/* Listado de productos */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Mostrando <span className="font-semibold">{products.length}</span>{" "}
              productos
            </p>
            <select className="rounded-md border border-gray-300 bg-white px-3 py-1 text-sm text-gray-700 shadow-sm">
              <option>Ordenar por defecto</option>
              <option>Precio: menor a mayor</option>
              <option>Precio: mayor a menor</option>
              <option>Más vendidos</option>
            </select>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-lg bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="relative h-40 w-full bg-gray-100">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-full w-full object-cover"
                  />
                  {product.badge && (
                    <span className="absolute left-2 top-2 rounded bg-indigo-600 px-2 py-1 text-xs font-semibold text-white">
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="flex flex-1 flex-col px-4 py-3">
                  <h3 className="text-sm font-semibold text-gray-900 group-hover:text-indigo-600">
                    {product.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs text-gray-600">
                    {product.description}
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-900">
                      {product.price.toFixed(2)} €
                    </p>
                    <button className="rounded-md bg-indigo-600 px-3 py-1 text-xs font-medium text-white hover:bg-indigo-700">
                      Ver detalles
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

