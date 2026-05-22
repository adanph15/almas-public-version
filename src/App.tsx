import './App.css'
import BentoGrid from './components/BentoGrid';
import Categoryes from '@/components/Categoryes';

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
    <div className="bg-stone-950 text-white cyber-pattern flex flex-col items-center justify-start w-full">
      <div className="my-30"></div>
      {/*hero*/}
      <div className="group flex relative lg:h-200  h-200 flex-col items-center gap-2 justify-center w-full">
        <h1 className="text-9xl font-extrabold z-40">Alma's Steps</h1>
        <h2 className="text-4xl font-bold z-40">Especialistas en Pavimentos</h2>
        <div
          className="
            absolute rounded-4xl z-10 w-45 h-65 bg-gray-900

            top-1/2 left-1/2
            -translate-x-1/2 -translate-y-1/2

            opacity-0 scale-10

            skew-x-0 skew-y-0

            transition-all duration-1000 ease-in-out

            group-hover:opacity-100
            group-hover:scale-100
            group-hover:skew-x-6 group-hover:skew-y-3
            group-hover:translate-x-120 group-hover:translate-y-10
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

            group-hover:opacity-100
            group-hover:scale-100
            {/*group-hover:skew-x-5 group-hover:skew-y-10*/}
            group-hover:translate-x-180 group-hover:translate-y-25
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

            group-hover:opacity-100
            group-hover:scale-100
            {/*group-hover:skew-x-5 group-hover:skew-y-10*/}
            group-hover:-translate-x-220 group-hover:-translate-y-25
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

            group-hover:opacity-100
            group-hover:scale-100
            {/*group-hover:skew-x-5 group-hover:skew-y-10*/}
            group-hover:-translate-x-150 group-hover:translate-y-10
          "
          style={{
            backgroundImage: "url('/1.webp')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat',
          }}
        />
      </div>

      <Categoryes />

      <div className="colecctions flex-col flex gap-10 items-center w-full h-200">
        <h2 className="text-7xl font-extrabold">Colecciones</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mx-50">
          <div className="relative flex flex-col justify-between p-4 gap-4 rounded-4xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)]">
            <div>
              <p className="">Pavimentos</p>
              <p className="">
                Suelos técnicos y decorativos de alta resistencia para interior
                y exterior, con acabados en madera, piedra o cerámica.
              </p>
            </div>
            <img className="rounded-3xl h-60 w-full" src={'/2.jpg'} />
          </div>
          <div className="relative p-4 rounded-4xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)]">
            <p>Rodapiés y Perfiles</p>
            <p>
              Soluciones de remate y transición que aportan continuidad estética
              y protección en encuentros de superficies.
            </p>
            <img className="rounded-b-4xl h-40 w-full" src={'/2.jpg'} />
          </div>
          <div className="relative p-4 rounded-4xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)]">
            <p>Paneles decorativos</p>
            <p>
              Revestimientos murales con diseños tridimensionales que
              transforman espacios interiores con textura y profundidad.
            </p>
            <img className="rounded-b-4xl h-40 w-full" src={'/2.jpg'} />
          </div>
          <div className="relative p-4 rounded-4xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)]">
            <p>Jardines verticales</p>
            <p>
              Sistemas vegetales verticales naturales o preservados que aportan
              frescura, acústica y diseño biophilic a cualquier entorno.
            </p>
            <img className="rounded-b-4xl h-40 w-full" src={'/2.jpg'} />
          </div>
        </div>
      </div>

      <div className="my-30"></div>
    </div>
  );
}

export default App
