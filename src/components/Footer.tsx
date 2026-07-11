const Footer = () => {

  const lists = [
    {
      title: 'Legal',
      links: [
        'Aviso legal',
        'Política de privacidad',
        'Condiciones de transporte',
      ],
    },
    {
      title: 'Contactar',
      links: [
        'C. Luis Suárez Suárez, 95, 35018 Las Palmas de Gran Canaria, Las Palmas',
        '+34 649 225 377',
        '+34 928 88 22 21',
        'hello@example.com',
        'Trabaja con nosotros',
      ],
    },
    {
      title: 'Comunidad',
      links: ['Instagram', 'Catálogo'],
    },
  ];

  return (
    <footer className="w-full border-t border-stone-200 bg-stone-50 pt-16 pb-8 text-stone-700 transition-colors duration-300 dark:border-[#2A2A2A] dark:bg-[#1A1A1A] dark:text-neutral-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 pb-12 border-b border-stone-200 dark:border-neutral-800">
          <div className="space-y-4 sm:col-span-2 md:col-span-1">
            <h3 className="text-xl text-left underline decoration-[#E9C886] font-semibold tracking-tight font-serif text-gray-100">
              Alma's Steps
            </h3>
            <p className="text-sm font-sans! text-left text-gray-300 max-w-xs">
              Pavimentos, rodapiés, paneles decorativos y jardines verticales
              para proyectos modernos y exigentes.
            </p>
          </div>

          <div>
            <h4 className="text-sm text-left font-sans! font-semibold text-[#E9C886] mb-4">
              Navegación
            </h4>
            <ul className="space-y-2 text-left font-sans! text-sm text-gray-300">
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Inicio</li>
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Pavimentos</li>
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Rodapiés y perfiles</li>
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Paneles decorativos</li>
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Jardines verticales</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm text-left font-sans! font-semibold text-[#E9C886] mb-4">
              Ayuda
            </h4>
            <ul className="space-y-2 text-left font-sans! text-sm text-gray-300">
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Preguntas frecuentes</li>
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Envíos y devoluciones</li>
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Condiciones de compra</li>
              <li className="hover:text-[#E3BE97] cursor-pointer transition-colors duration-300">Política de privacidad</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm text-left font-sans! font-semibold text-[#E9C886] mb-4">
              Contacto
            </h4>
            <ul className="space-y-2 text-left font-sans! text-sm text-gray-300">
              <li>info@tumarca.com</li>
              <li>+34 649 22 53 77</li>
              <li>Atención de lunes a viernes</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between pt-6 gap-4">
          <p className="text-xs font-sans! text-left text-gray-300">
            © {new Date().getFullYear()} Alma's Steps. Todos los derechos
            reservados.
          </p>
          <div className="flex items-center font-sans! text-left gap-4 text-xs text-gray-300">
            <span>Instagram</span>
            <span>LinkedIn</span>
            <span>Facebook</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer