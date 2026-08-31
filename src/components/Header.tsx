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
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0D0D0D]/80 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.18)]">
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <Link
          to="/"
          className="shrink-0 transition-opacity duration-300 hover:opacity-90"
          aria-label="Canarias Parquets - Inicio"
        >
          <img
            src="/logo.png"
            alt="Canarias Parquets"
            className="h-12 w-auto sm:h-14"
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
                  <span className="cursor-not-allowed text-sm font-medium tracking-[0.12em] text-gray-500 uppercase">
                    {item.name}
                  </span>
                </Tooltip>
              );
            }

            return (
              <Link
                key={item.name}
                to={item.href}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#EDEDED] transition-all duration-300 hover:text-[#E9C886]"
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
            className="cursor-pointer rounded-full border border-[#E9C886]/80 bg-[#E9C886]/8 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E9C886] transition-all duration-300 hover:bg-[#E9C886] hover:text-[#0D0D0D]"
          >
            Solicitar información
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen(true)}
          className="rounded-full border border-white/10 bg-white/5 p-2.5 text-[#F5F5F5] transition-colors duration-300 hover:border-[#E9C886]/60 hover:text-[#E9C886] lg:hidden"
          aria-label="Abrir menú"
        >
          <Bars3Icon className="size-5" />
        </button>
      </nav>

      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="relative z-50 lg:hidden"
      >
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" />

        <DialogPanel className="fixed inset-y-0 right-0 w-full max-w-sm overflow-y-auto border-l border-white/10 bg-[#0F0F0F] p-6 shadow-[0_0_60px_rgba(0,0,0,0.45)]">
          <div className="flex items-center justify-between">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <img
                src="/logo.png"
                alt="Canarias Parquets"
                className="h-12 w-auto"
              />
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-full border border-white/10 bg-white/5 p-2 text-gray-200"
              aria-label="Cerrar menú"
            >
              <XMarkIcon className="size-5" />
            </button>
          </div>

          <div className="mt-10 space-y-2">
            {navigation.map((item) => {
              if (!item.available) {
                return (
                  <div
                    key={item.name}
                    className="rounded-2xl border border-white/5 bg-white/[0.02] px-3 py-3 text-base font-medium text-gray-500"
                  >
                    {item.name}
                    <span className="mt-1 block text-[10px] font-medium uppercase tracking-[0.2em] text-gray-600">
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
                  className="block rounded-2xl border border-transparent px-3 py-3 text-base font-medium text-[#F2F2F2] transition-all duration-300 hover:border-[#E9C886]/35 hover:bg-[#E9C886]/5 hover:text-[#E9C886]"
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          <div className="mt-10 border-t border-white/10 pt-6">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                scrollToContact();
              }}
              className="block w-full rounded-full border border-[#E9C886]/80 bg-[#E9C886] px-4 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0D0D0D]"
            >
              Solicitar información
            </button>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
};

export default Header;