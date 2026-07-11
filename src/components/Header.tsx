import ThemeToggle from "@/hooks/ThemeToggle";
import { Dialog, DialogPanel } from "@headlessui/react";
import { Bars3Icon, MoonIcon, SunIcon, XMarkIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import Tooltip from "./Tooltip";

const navigation = [
  { name: 'Pavimentos', href: '/coleccion/pavimentos', available: true },
  { name: 'Rodapiés y Perfiles', href: '/coleccion/rodapies-perfiles', available: true },
  { name: 'Paneles decorativos', href: '/coleccion/paneles-decorativos', available: true },
  { name: 'Jardines verticales', href: '/coleccion/jardines-verticales', available: false },
]

const Header = () => {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    return (
        <header className="inset-x-0 top-0 sticky z-50 border-b border-stone-200 bg-white/90 backdrop-blur-sm transition-colors duration-300 dark:border-[#2A2A2A] dark:bg-[#0D0D0D]/90">
        <nav aria-label="Global" className="flex items-center justify-between px-6 lg:px-8">
          <div className="flex gap-12.5 items-center">
            <a href="/" className="-m-1.5 p-1.5 cursor-pointer!">
              <span className="sr-only">Alma's Steps</span>
              <img
                alt="Alma's Steps"
                src="/logo.png"
                className="h-16 w-auto"
              />
            </a>
            <div className="hidden lg:flex lg:gap-10">
              {navigation.map((item) => {
                if (!item.available) {
                  return (
                    <Tooltip key={item.name} position="bottom" tooltipText="Esta colección estará disponible próximamente. Permanece atento a nuestras próximas novedades.">
                      <span className="cursor-pointer! text-sm/6 font-sans! font-medium text-gray-400">
                        {item.name}
                      </span>
                    </Tooltip>
                  );
                } else {
                  return (
                    <a key={item.name} href={item.href} className="cursor-pointer! text-sm/6 font-sans! font-medium text-gray-200 hover:text-[#E9C886] transition-all duration-500 ease-in-out">
                      {item.name}
                    </a>
                  );
                }
              })}
            </div>
          </div>
          <div className="hidden lg:flex lg:flex-1 gap-10 lg:justify-end items-center">
              <span className="flex gap-2.5 items-center">
                <svg xmlns="http://www.w3.org/2000/svg" height="18" width="18" viewBox="0 0 640 640"><path fill="#CFCFCF" d="M224.2 89C216.3 70.1 195.7 60.1 176.1 65.4L170.6 66.9C106 84.5 50.8 147.1 66.9 223.3C104 398.3 241.7 536 416.7 573.1C493 589.3 555.5 534 573.1 469.4L574.6 463.9C580 444.2 569.9 423.6 551.1 415.8L453.8 375.3C437.3 368.4 418.2 373.2 406.8 387.1L368.2 434.3C297.9 399.4 241.3 341 208.8 269.3L253 233.3C266.9 222 271.6 202.9 264.8 186.3L224.2 89z"/></svg>
                <p className="text-base font-sans! text-[#E9C886]">+34 649 22 53 77</p>
              </span>
              <div className="relative w-5 h-5">
                <Tooltip position="bottom" tooltipText="La tienda está en proceso de creación. Muy pronto estará disponible.">
                  <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
                    <path fill="#e5e7eb" d="M24 48C10.7 48 0 58.7 0 72C0 85.3 10.7 96 24 96L69.3 96C73.2 96 76.5 98.8 77.2 102.6L129.3 388.9C135.5 423.1 165.3 448 200.1 448L456 448C469.3 448 480 437.3 480 424C480 410.7 469.3 400 456 400L200.1 400C188.5 400 178.6 391.7 176.5 380.3L171.4 352L475 352C505.8 352 532.2 330.1 537.9 299.8L568.9 133.9C572.6 114.2 557.5 96 537.4 96L124.7 96L124.3 94C119.5 67.4 96.3 48 69.2 48L24 48zM208 576C234.5 576 256 554.5 256 528C256 501.5 234.5 480 208 480C181.5 480 160 501.5 160 528C160 554.5 181.5 576 208 576zM432 576C458.5 576 480 554.5 480 528C480 501.5 458.5 480 432 480C405.5 480 384 501.5 384 528C384 554.5 405.5 576 432 576z"/>
                  </svg>
                </Tooltip>
              </div>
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
                  <ThemeToggle />
                </div>
              </div>
            </div>
          </DialogPanel>
        </Dialog>
      </header>
    )
}

export default Header;