import './App.css'
import Categoryes from '@/components/Categoryes';
import Collections from '@/pages/Home/components/Collections';
import Faqs from '@/pages/Home/components/Faqs';

function App() {

  const items1 = [
  {
    title: "Realismo visual",
    description: "Texturas sincronizadas...",
    rowSpan: 2,
    colSpan: 2,
    photo: {
      photoUrl: "/14.jpg",
      photoStyle: "left"
    },
    href: "#",
    style: "left"
  },
  {
    title: "Durabilidad",
    description: "Resistente al uso intensivo",
    rowSpan: 1,
    style: "middleSmall"
  },
  {
    title: "Durabilidad",
    description: "Resistente al uso intensivo",
    rowSpan: 2,
    style: "right"
  },
  {
    title: "Durabilidad",
    description: "Resistente al uso intensivo",
    rowSpan: 1,
    style: "middleSmall"
  },
  
];
  const items = [
    { title: "Roble Llanos", price: "29,48 €/m²", img: "/2.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
    onStock: true},
    { title: "Roble Cali", price: "29,48 €/m²", img: "/3.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
      onStock: false },
    { title: "Roble Medellín", price: "29,48 €/m²", img: "/4.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
      onStock: true },
    { title: "Roble Santander", price: "29,48 €/m²", img: "/5.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
      onStock: true },
    { title: "Roble Valle", price: "29,48 €/m²", img: "/6.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
      onStock: false },
    { title: "Beige Alameda", price: "29,48 €/m²", img: "/7.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
      onStock: false },
    { title: "Gris Peñol", price: "29,48 €/m²", img: "/8.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
      onStock: false },
    { title: "Gris Pereira", price: "29,48 €/m²", img: "/9.jpg", description: "El destaca por sus tonos roble medios y naturales que aportanRoble Llanos\n" +
        "equilibrio, elegancia y calidez al espacio. Su color es muy versátil y permite\n" +
        "crear ambientes modernos y acogedores, combinando fácilmente con\n" +
        "diferentes estilos de decoración, desde contemporáneo hasta nórdico\n" +
        "o clásico.",
      onStock: false },

  ];

  return (
    <div className="bg-stone-950 h-screen overflow-y-scroll snap-y snap-mandatory">
      <section className="h-screen snap-start">
        <div className="group flex relative h-150 flex-col items-center gap-2 justify-center w-full">
          <h1 className="text-9xl font-extrabold z-40 font-serif text-center">
            <span className="underline decoration-2 decoration-[#E3BE97]">
              Alma's
            </span>{' '}
            <span className="underline decoration-2 decoration-[#E3BE97]">
              Steps
            </span>
          </h1>
          <h2 className="text-4xl font-bold z-40 font-display">
            Especialistas en Pavimentos
          </h2>
          <div
            className="
            absolute rounded-4xl z-10 w-45 h-65 bg-gray-900

            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2

            opacity-0 scale-10

            skew-x-0 skew-y-0

            transition-all duration-1000 ease-in-out

            group-hover:lg:opacity-100
            group-hover:scale-100
            group-hover:skew-x-6 group-hover:skew-y-3
            group-hover:translate-x-30 group-hover:translate-y-40
            group-hover:lg:translate-x-120 group-hover:lg:translate-y-10
          "
            style={{
              backgroundImage: "url('/1.webp')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />

          <div
            className="
            absolute rounded-4xl z-10 w-45 h-65 bg-gray-900
            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2

            opacity-0 scale-10

            {/*skew-x-0 skew-y-0*/}

            transition-all duration-1000 ease-in-out

            group-hover:lg:opacity-100
            group-hover:scale-100
            {/*group-hover:skew-x-5 group-hover:skew-y-10*/}
            group-hover:translate-x-30 group-hover:-translate-y-75
            group-hover:lg:translate-x-180 group-hover:lg:translate-y-25
          "
            style={{
              backgroundImage: "url('/1.webp')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />

          <div
            className="
            absolute rounded-4xl z-10 w-45 h-65 bg-gray-900
            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2

            opacity-0 scale-10

            {/*skew-x-0 skew-y-0*/}

            transition-all duration-1000 ease-in-out

            group-hover:lg:opacity-100
            group-hover:scale-100
            {/*group-hover:skew-x-5 group-hover:skew-y-10*/}
            group-hover:lg:-translate-x-220 group-hover:lg:-translate-y-25
          "
            style={{
              backgroundImage: "url('/1.webp')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />

          <div
            className="
            absolute rounded-4xl z-10 w-45 h-65 bg-gray-900
            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2

            opacity-0 scale-10

            {/*skew-x-0 skew-y-0*/}

            transition-all duration-1000 ease-in-out

            group-hover:lg:opacity-100
            group-hover:scale-100
            {/*group-hover:skew-x-5 group-hover:skew-y-10*/}
            group-hover:lg:-translate-x-150 group-hover:lg:translate-y-10
          "
            style={{
              backgroundImage: "url('/1.webp')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundRepeat: 'no-repeat',
            }}
          />
        </div>
      </section>

      {/* CATEGORYES */}
      <section className="h-screen snap-start">
        <Categoryes />
      </section>

      {/* COLLECTIONS */}
      <section className="h-screen snap-start">
        <Collections />
      </section>

      {/* FAQS */}
      <section className="h-screen snap-start">
        <Faqs />
      </section>
    </div>
  );
}

export default App
