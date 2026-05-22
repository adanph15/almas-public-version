import "./Categoryes.css";
import { useEffect, useState } from 'react';

const Categoryes = () => {
  const [isDesktop, setIsDesktop] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');

    const update = () => setIsDesktop(mq.matches);
    update();

    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const items = [
    {
      title: 'Pavimentos',
      desc: 'Suelos técnicos y decorativos de alta resistencia para interior y exterior, con acabados en madera, piedra o cerámica.',
      img: '/2.jpg',
    },
    {
      title: 'Rodapiés y Perfiles',
      desc: 'Soluciones de remate y transición que aportan continuidad estética y protección en encuentros de superficies.',
      img: '/3.jpg',
    },
    {
      title: 'Paneles decorativos',
      desc: 'Revestimientos murales con diseños tridimensionales que transforman espacios interiores con textura y profundidad.',
      img: '/4.jpg',
    },
    {
      title: 'Jardines verticales',
      desc: 'Sistemas vegetales verticales naturales o preservados que aportan frescura, acústica y diseño biophilic a cualquier entorno.',
      img: '/5.jpg',
    },
  ];

  return (
    <div
      className={`scene ${isDesktop ? 'desktop' : 'mobile'}`}
      onMouseEnter={() => isDesktop && setHovered(true)}
      onMouseLeave={() => isDesktop && setHovered(false)}
    >
      <h2 className={`title ${hovered ? 'hide' : ''}`}>Colecciones</h2>

      <div
        className={`wrap ${isDesktop ? 'desktop' : 'mobile'} ${hovered ? 'active' : ''}`}
      >
        {items.map((item, i) => (
          <div key={i} className="glass flex flex-col gap-3">
            <a className="text-2xl font-semibold cursor-pointer hover:text-[#e3be97] transition-colors duration-500">
              {item.title}
            </a>

            <p className="text-lg opacity-80">{item.desc}</p>
            <div className="relative w-full grow">
              <div className="absolute inset-px top-10 left-0 bottom-0 right-10 overflow-hidden rounded-tr-xl bg-gray-900/60 outline outline-white/10">
                <img
                  alt=""
                  aria-label="hidden"
                  src={item.img}
                  className="w-full object-cover object-bottom"
                />
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}


export default Categoryes;