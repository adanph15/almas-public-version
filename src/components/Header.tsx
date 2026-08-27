import { Dialog, DialogPanel } from "@headlessui/react";
import {
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import { useState } from "react";
import { Link } from "react-router-dom";

import Tooltip from "./Tooltip";

const navigation = [
  {
    name: "Pavimentos",
    href: "/coleccion/pavimentos",
    available: true,
  },
  {
    name: "Rodapiés y Perfiles",
    href: "/coleccion/rodapies-perfiles",
    available: true,
  },
  {
    name: "Paneles decorativos",
    href: "/coleccion/paneles-decorativos",
    available: true,
  },
  {
    name: "Jardines verticales",
    href: "/coleccion/jardines-verticales",
    available: false,
  },
];

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const scrollToContact = () => {
    const contactSection = document.getElementById("contacto");

    if (contactSection) {
      contactSection.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#2A2A2A] bg-[#0D0D0D]/90 backdrop-blur-md">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-20 max-w-400 items-center justify-between px-6 lg:px-8"
      >
        <Link
          to="/"
          className="shrink-0"
          aria-label="Canarias Parquets - Inicio"
        >
          <img
            src="/logo.png"
            alt="Canarias Parquets"
            className="h-14 w-auto"
          />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map((item) => {
            if (!item.available) {
              return (
                <Tooltip
                  key={item.name}
                  position="bottom"
                  tooltipText="Esta colección estará disponible próximamente."
                >
                  <span className="cursor-not-allowed text-sm font-medium text-gray-500">
                    {item.name}
                  </span>
                </Tooltip>
              );
            }

            return (
              <Link
                key={item.name}
                to={item.href}
                className="text-sm font-medium text-gray-200 transition-colors duration-300 hover:text-[#E9C886]"
              >
                {item.name}
              </Link>
            );
          })}
        </div>

        <div className="hidden items-center gap-6 lg:flex">
          <button
            type="button"
            onClick={scrollToContact}
            className="cursor-pointer rounded-md border border-[#E9C886] px-4 py-2 text-sm font-medium text-[#E9C886] transition-all duration-300 hover:bg-[#E9C886] hover:text-[#0D0D0D]"
          >
            Solicitar información
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="rounded-md p-2 text-gray-200 lg:hidden"
          aria-label="Abrir menú"
        >
          <Bars3Icon className="size-6" />
        </button>
      </nav>

      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="relative z-50 lg:hidden"
      >
        <div className="fixed inset-0 bg-black/60" />

        <DialogPanel className="fixed inset-y-0 right-0 w-full max-w-sm overflow-y-auto bg-[#0D0D0D] p-6">
          <div className="flex items-center justify-between">
            <Link
              to="/"
              onClick={() => setMobileMenuOpen(false)}
            >
              <img
                src="/logo.png"
                alt="Canarias Parquets"
                className="h-12 w-auto"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-md p-2 text-gray-200"
              aria-label="Cerrar menú"
            >
              <XMarkIcon className="size-6" />
            </button>
          </div>

          <div className="mt-10 space-y-2">
            {navigation.map((item) => {
              if (!item.available) {
                return (
                  <div
                    key={item.name}
                    className="rounded-lg px-3 py-3 text-base font-medium text-gray-500"
                  >
                    {item.name}
                    <span className="mt-1 block text-xs font-normal text-gray-600">
                      Próximamente
                    </span>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block rounded-lg px-3 py-3 text-base font-medium text-gray-200 transition-colors hover:bg-white/5 hover:text-[#E9C886]"
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="mt-10 border-t border-[#2A2A2A] pt-6">
            <Link
              to="/#contacto"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-5 block rounded-md bg-[#E9C886] px-4 py-3 text-center text-sm font-semibold text-[#0D0D0D]"
            >
              Solicitar información
            </Link>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
};

export default Header;