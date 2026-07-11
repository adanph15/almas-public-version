import { useEffect, useRef, useState } from 'react';

type Collection = {
  title: string;
  description: string;
  imgUrl: string;
  href: string;
};

const Collections = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  const collectionsList: Collection[] = [
    {
      title: 'Pavimentos',
      description:
        'Suelos técnicos y decorativos de alta resistencia para interior y exterior, con acabados en madera, piedra o cerámica.',
      imgUrl: '/2.jpg',
      href: '/pavimentos',
    },
    {
      title: 'Rodapiés y Perfiles',
      description:
        'Soluciones de remate y transición que aportan continuidad estética y protección en encuentros de superficies.',
      imgUrl: '/3.jpg',
      href: '/pavimentos',
    },
    {
      title: 'Paneles decorativos',
      description:
        'Revestimientos murales con diseños tridimensionales que transforman espacios interiores con textura y profundidad.',
      imgUrl: '/4.jpg',
      href: '/pavimentos',
    },
    {
      title: 'Jardines verticales',
      description:
        'Sistemas vegetales verticales naturales o preservados que aportan frescura, acústica y diseño biophilic a cualquier entorno.',
      imgUrl: '/5.jpg',
      href: '/pavimentos',
    },
  ];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // solo una vez
        }
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative flex h-full w-full flex-col items-center gap-10 bg-stone-100 p-6 text-stone-900 transition-colors duration-300 dark:bg-stone-700 dark:text-white lg:p-16"
    >
      <h2 className="text-7xl font-extrabold font-serif">
        Descubre nuestras colecciones
      </h2>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {collectionsList.map((collection, index) => (
          <a
            key={index}
            href={collection.href}
            className={`
              block group lg:h-100 font-display
              transition-all duration-700 ease-out
              ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}
            `}
            style={{
              transitionDelay: visible ? `${index * 120}ms` : '0ms',
            }}
          >
            <div className="relative flex flex-col justify-between p-4 gap-4 rounded-4xl bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)] hover:shadow-xl hover:-translate-y-1 transition-all ease-in-out duration-500">
              <div>
                <p className="after:content-['_↗'] text-2xl font-serif text-[#e3be97] font-semibold lg:text-white group-hover:text-[#e3be97] transition-colors duration-500">
                  {collection.title}
                </p>
                <p className="text-lg mt-2 line-clamp-4 font-display">
                  {collection.description}
                </p>
              </div>

              <img
                alt={collection.title}
                className="rounded-3xl h-60 w-full"
                src={collection.imgUrl}
              />
            </div>
          </a>
        ))}
      </div>

      <div className="absolute bottom-0 flex w-full items-center justify-between border-y-8 border-white bg-stone-200 dark:bg-stone-950">
        <p className="text-left font-serif w-1/3 text-3xl max-w-sm px-12 py-6">
          <span className="font-bold text-[#e3be97]">Servicios</span> para{' '}
          <span className="font-bold text-[#e3be97]">hacer realidad</span> tus{' '}
          <span className="font-bold text-[#e3be97]">ideas</span>
        </p>
        <div className="relative w-2/3 border-l-8 border-white px-12 py-6 h-full flex justify-around gap-8 items-center overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{ backgroundImage: "url('/44.jpg')" }}
          />
          <div className="relative z-10 rounded-xl w-65 bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)] p-4">
            <img
              className="rounded-lg aspect-3/2 object-cover"
              src="/prueba.webp"
            />
            <p className="text-lg font-display mt-2">Recogida gratuita</p>
          </div>
          <div className="relative z-10 rounded-xl w-65 bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)] p-4">
            <img
              className="rounded-lg aspect-3/2 object-cover"
              src="/prueba.webp"
            />
            <p className="text-lg font-display mt-2">Recogida gratuita</p>
          </div>
          <div className="relative z-10 rounded-xl w-65 bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)] p-4">
            <img
              className="rounded-lg aspect-3/2 object-cover"
              src="/prueba.webp"
            />
            <p className="text-lg font-display mt-2">Recogida gratuita</p>
          </div>
          <div className="relative z-10 rounded-xl w-65 bg-white/10 border border-white/20 backdrop-blur-md shadow-[0_25px_25px_rgba(0,0,0,0.2)] p-4">
            <img
              className="rounded-lg aspect-3/2 object-cover"
              src="/prueba.webp"
            />
            <p className="text-lg font-display mt-2">Recogida gratuita</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Collections;
