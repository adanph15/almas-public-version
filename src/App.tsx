import { useState } from 'react'
import { Dialog, DialogPanel } from '@headlessui/react'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import './App.css'
import Footer from "@/components/Footer";

const navigation = [
  { name: 'Pavimentos', href: '#' },
  { name: 'Rodapiés y Perfiles', href: '#' },
  { name: 'Paneles decorativos', href: '#' },
  { name: 'Jardines verticales', href: '#' },
  { name: 'Jardines verticales', href: '#' },
]

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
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
    <div className="bg-white dark:bg-stone-950 w-full">
      <header className="absolute inset-x-0 top-0 z-50">
        <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-8">
          <div className="flex lg:flex-1">
            <a href="#" className="-m-1.5 p-1.5">
              <span className="sr-only">Your Company</span>
              <img
                alt=""
                src="/logo.webp"
                className="h-16 w-auto bg-[#E9C886]"
              />
            </a>
          </div>
          <div className="flex lg:hidden">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 dark:text-gray-200"
            >
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="hidden lg:flex lg:gap-x-12">
            {navigation.map((item) => (
              <a key={item.name} href={item.href} className="text-sm/6 font-semibold dark:text-white cursor-pointer">
                {item.name}
              </a>
            ))}
          </div>
          <div className="hidden lg:flex lg:flex-1 lg:justify-end">
            <a href="#" className="text-sm/6 font-semibold dark:text-white">
              Log in <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </nav>
        <Dialog open={mobileMenuOpen} onClose={setMobileMenuOpen} className="lg:hidden">
          <div className="fixed inset-0 z-50" />
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-gray-900 p-6 sm:max-w-sm sm:ring-1 sm:ring-gray-100/10">
            <div className="flex items-center justify-between">
              <a href="#" className="-m-1.5 p-1.5">
                <span className="sr-only">Your Company</span>
                <img
                  alt=""
                  src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                  className="h-8 w-auto"
                />
              </a>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="-m-2.5 rounded-md p-2.5 text-gray-200"
              >
                <span className="sr-only">Close menu</span>
                <XMarkIcon aria-hidden="true" className="size-6" />
              </button>
            </div>
            <div className="mt-6 flow-root">
              <div className="-my-6 divide-y divide-white/10">
                <div className="space-y-2 py-6">
                  {navigation.map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      className="-mx-3 block rounded-lg px-3 py-2 text-base/7 font-semibold text-white hover:bg-white/5"
                    >
                      {item.name}
                    </a>
                  ))}
                </div>
                <div className="py-6">
                  <a
                    href="#"
                    className="-mx-3 block rounded-lg px-3 py-2.5 text-base/7 font-semibold text-white hover:bg-white/5"
                  >
                    Log in
                  </a>
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>
      <div className="flex items-center justify-center w-full">
        <div className="my-30 w-[95%] flex flex-col gap-24 sm:gap-32 items-center justify-center bg-stone-950">
          <div className="overflow-hidden w-full lg:max-w-7xl lg:px-8">
            <div className="relative w-full h-170 rounded-lg lg:rounded-4xl overflow-hidden bg-cover bg-center"
                 style={{backgroundImage: "url('/prueba.webp')"}}
            >
              <div className="absolute inset-0 bg-black/65"></div>
              <div className="relative z-10 flex flex-col items-center justify-center h-full px-10 text-white">
                <div className="flex flex-col items-start justify-center">
                  <p className="text-5xl text-left font-extrabold text-shadow-lg">Colección de</p>
                  <p className="text-9xl text-left text-[#E3BE97] text-shadow-lg font-extrabold leading-none">
                    PAVIMENTOS
                  </p>
                  <p className="max-w-xl text-left mt-6 text-lg">
                    Nuestros suelos no solo son bellos; están diseñados para durar.
                    Gracias al núcleo SPC, son 100% resistentes al agua, dimensionalmente estables
                    y mantienen su forma en cualquier clima.
                  </p>
                </div>
              </div>
              <div
                className="absolute bottom-6 right-6 bg-black/40 border-2 border-[#E3BE97] backdrop-blur-md px-4 py-2 rounded-full text-[#E3BE97] z-10">
                <p className="text-lg text-left font-semibold after:content-['_↗']">Garantía y certificaciones</p>
              </div>
            </div>
          </div>
          <div className="">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
              <p className="mx-auto mt-2 text-center text-4xl font-semibold tracking-tight text-balance text-[#E3BE97] sm:text-5xl">
                Características principales
              </p>
              <div className="mt-10 grid gap-4 sm:mt-16 lg:h-105 lg:grid-cols-3 lg:grid-rows-2">
                <div className="relative h-105 lg:row-span-2">
                  <div className="absolute inset-px rounded-lg bg-stone-800 lg:rounded-l-4xl" />
                  <div className="relative flex h-105 flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
                    <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                        Realismo visual
                      </p>
                      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                        Texturas sincronizadas que reproducen fielmente la veta natural del roble para un acabado auténtico y elegante.
                      </p>
                    </div>
                    <div className="@container relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-md">
                      <div className="absolute inset-x-10 top-10 bottom-0 overflow-hidden rounded-t-xl bg-stone-900 outline outline-white/20">
                        <img
                          alt=""
                          src="/14.jpg"
                          className="h-full object-fill object-top"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 lg:rounded-l-4xl" />
                </div>
                <div className="relative h-57 lg:h-auto max-lg:row-start-1">
                  <div className="absolute inset-px rounded-lg bg-stone-800 max-lg:rounded-t-4xl" />
                  <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-t-[calc(2rem+1px)]">
                    <div className="px-8 sm:px-10 ">
                      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                        Máxima durabilidad
                      </p>
                      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                        Diseñado para resistir el paso del tiempo en hogares y espacios comerciales de alto tránsito.
                      </p>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-t-4xl" />
                </div>
                <div className="relative h-57 lg:h-auto max-lg:row-start-3 lg:col-start-2 lg:row-start-2">
                  <div className="absolute inset-px rounded-lg bg-stone-800" />
                  <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[calc(var(--radius-lg)+1px)]">
                    <div className="px-8 sm:px-10">
                      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center after:content-['_↗'] cursor-pointer">
                        La Ciencia detrás de cada paso
                      </p>
                      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                        Tecnología de 5 capas para una resistencia indestructible
                      </p>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15" />
                </div>
                <div className="relative h-105 lg:row-span-2">
                  <div className="absolute inset-px rounded-lg bg-stone-800 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
                  <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
                    <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center">
                        Resistente al agua
                      </p>
                      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                        La estética de la madera con la tranquilidad de un suelo totalmente resistente al agua y la humedad
                      </p>
                    </div>
                    <div className="relative min-h-120 w-full grow">
                      <div className="absolute inset-px top-10 right-0 bottom-0 left-10 overflow-hidden rounded-tl-xl bg-gray-900/60 outline outline-white/10">
                        <img
                          alt=""
                          src="/20.webp"
                          className="w-full object-cover object-bottom"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
                </div>
              </div>
            </div>
          </div>
          <div className="">
            <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
              <p className="mx-auto mt-2 text-center text-4xl font-semibold tracking-tight text-balance text-[#E3BE97] sm:text-5xl">
                Colecciones
              </p>
              <div className="mt-10 grid gap-4 sm:mt-16 lg:h-105 lg:grid-cols-3">
                <div className="relative h-105 ">
                  <div className="absolute inset-px rounded-lg bg-stone-800 lg:rounded-l-4xl" />
                  <div className="relative flex h-105 flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
                    <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center after:content-['_↗']">
                        On Wood
                      </p>
                      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                        La colección On Wood combina la estética natural de
                        la madera con la tecnología SPC de última generación,
                        ofreciendo un suelo resistente, estable y
                        totalmente impermeable.
                        Diseñada para viviendas, hoteles, tiendas y
                        espacios comerciales donde se busca elegancia,
                        durabilidad y fácil mantenimiento.
                      </p>
                    </div>
                    <div className="@container relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-md">
                      <div className="absolute inset-x-10 top-10 bottom-0 overflow-hidden rounded-t-xl bg-stone-900 outline outline-white/20">
                        <img
                          alt=""
                          src="/14.jpg"
                          className="h-full object-fill object-top"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 lg:rounded-l-4xl" />
                </div>
                <div className="relative h-105 ">
                  <div className="absolute inset-px rounded-lg bg-stone-800 max-lg:rounded-t-4xl" />
                  <div className="relative flex h-105 flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] lg:rounded-l-[calc(2rem+1px)]">
                    <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center after:content-['_↗']">
                        On Exteriores
                      </p>
                      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                        La colección On Wood combina la estética natural de
                        la madera con la tecnología SPC de última generación,
                        ofreciendo un suelo resistente, estable y
                        totalmente impermeable.
                        Diseñada para viviendas, hoteles, tiendas y
                        espacios comerciales donde se busca elegancia,
                        durabilidad y fácil mantenimiento.
                      </p>
                    </div>
                    <div className="@container relative min-h-120 w-full grow max-lg:mx-auto max-lg:max-w-md">
                      <div className="absolute inset-x-10 top-10 bottom-0 overflow-hidden rounded-t-xl bg-stone-900 outline outline-white/20">
                        <img
                          alt=""
                          src="/14.jpg"
                          className="h-full object-fill object-top"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-t-4xl" />
                </div>
                <div className="relative h-105 ">
                  <div className="absolute inset-px rounded-lg bg-stone-800 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
                  <div className="relative flex h-full flex-col overflow-hidden rounded-[calc(var(--radius-lg)+1px)] max-lg:rounded-b-[calc(2rem+1px)] lg:rounded-r-[calc(2rem+1px)]">
                    <div className="px-8 pt-8 pb-3 sm:px-10 sm:pt-10 sm:pb-0">
                      <p className="mt-2 text-lg font-medium tracking-tight text-white max-lg:text-center after:content-['_↗']">
                        On Stone
                      </p>
                      <p className="mt-2 max-w-lg text-sm/6 text-gray-400 max-lg:text-center">
                        La colección On Stone está inspirada en la elegancia y sobriedad de la
                        piedra natural, ofreciendo diseños modernos y atemporales en formato losa.
                        Esta colección combina estética contemporánea con la resistencia del vinilo SPC,
                        siendo ideal para espacios modernos, comerciales o viviendas actuales.
                      </p>
                    </div>
                    <div className="relative min-h-120 w-full grow">
                      <div className="absolute inset-px top-10 right-0 bottom-0 left-10 overflow-hidden rounded-tl-xl bg-gray-900/60 outline outline-white/10">
                        <img
                          alt=""
                          src="/20.webp"
                          className="w-full object-cover object-bottom"
                        />
                      </div>
                    </div>
                  </div>
                  <div className="pointer-events-none absolute inset-px rounded-lg shadow-sm outline outline-white/15 max-lg:rounded-b-4xl lg:rounded-r-4xl" />
                </div>
              </div>
            </div>
          </div>
          <div className="mx-auto max-w-2xl px-6 lg:max-w-7xl lg:px-8">
            <p className=" mt-2 text-center text-4xl font-semibold tracking-tight text-balance text-[#E3BE97] sm:text-5xl">
              Productos
            </p>
            <ul className="flex flex-wrap mt-10 sm:mt-16 gap-4 just lg:justify-center-safe">
              {items.map((item, index) => (
                <li key={index} className={`${item.onStock ? 'bg-stone-800 transition-all ease-in-out duration-500 hover:scale-[102%] hover:bg-stone-900 cursor-pointer' : 'bg-stone-900 cursor-not-allowed'} p-3 border overflow-hidden border-[#000000]/10 lg:w-87 w-75 gap-4 shadow-2xl rounded-xl flex flex-col items-start`}>
                  <div className="w-full relative aspect-3/2 overflow-hidden rounded-lg">
                    {!item.onStock && (
                      <div className="absolute bottom-3 right-3 bg-stone-950 px-3 py-1 rounded-md">
                        Sin stock
                      </div>
                    )}
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex flex-col items-start justify-center gap-1.5 ">
                    <p className="font-medium text-xl text-white line-clamp-1">
                      {item.title}
                    </p>
                    <p className="font-medium text-xs text-left line-clamp-3 text-[#8A8A8A]">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between w-full">
                    <p className="font-medium text-2xl text-white ">
                      {item.price}
                    </p>
                    <button className="bg-[#E9C886] text-black font-medium rounded-lg p-2">
                      Añadir al carrito
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div  className="my-30"></div>
      <Footer />
    </div>
  )
}

export default App
