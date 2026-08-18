import { Link } from "react-router-dom";
import {
  ArrowUpRightIcon,
  ChevronRightIcon,
  PhoneIcon,
  EnvelopeIcon,
} from "@heroicons/react/24/outline";

type FooterLink = {
  label: string;
  href?: string;
  disabled?: boolean;
  external?: boolean;
  tooltip?: string;
};

const navigationLinks: FooterLink[] = [
  {
    label: "Inicio",
    href: "/",
  },
  {
    label: "Pavimentos",
    href: "/coleccion/pavimentos",
  },
  {
    label: "Rodapiés y perfiles",
    href: "/coleccion/rodapies-perfiles",
  },
  {
    label: "Paneles decorativos",
    href: "/coleccion/paneles-decorativos",
  },
  {
    label: "Jardines verticales",
    href: "/coleccion/jardines-verticales",
    disabled: true,
    tooltip: "Colección próximamente disponible",
  },
  {
    label: "Contacto",
    href: "#contacto",
  },
];

const helpLinks: FooterLink[] = [
  {
    label: "Preguntas frecuentes",
    href: "#faq",
  },
  {
    label: "Envíos y devoluciones",
    disabled: true,
    tooltip: "Disponible cuando se habilite la tienda online",
  },
  {
    label: "Condiciones de compra",
    disabled: true,
    tooltip: "Disponible cuando se habilite la tienda online",
  },
  {
    label: "Política de privacidad",
    href: "/privacidad",
  },
];

const socialLinks: FooterLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/canariasparquets/?hl=es",
    external: true,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/canariasparquets/",
    external: true,
  },
];

const FooterLinkItem = ({ link }: { link: FooterLink }) => {
  if (link.disabled) {
    return (
      <li>
        <span
          title={link.tooltip}
          className="
            group flex items-center justify-between
            cursor-not-allowed
            text-sm text-neutral-500
            transition-colors gap-2
          "
        >
          <span>{link.label}</span>

          <span className="text-[10px] uppercase tracking-wider text-neutral-600">
            Próximamente
          </span>
        </span>
      </li>
    );
  }

  if (link.external) {
    return (
      <li>
        <a
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="
            group flex items-center justify-between
            text-sm text-neutral-300
            transition-colors duration-300
            hover:text-[#E9C886]
          "
        >
          <span>{link.label}</span>

          <ArrowUpRightIcon
            className="
              size-4
              opacity-0
              -translate-x-1
              transition-all duration-300
              group-hover:translate-x-0
              group-hover:opacity-100
            "
          />
        </a>
      </li>
    );
  }

  if (link.href?.startsWith("#")) {
    return (
      <li>
        <a
          href={link.href}
          className="
            group flex items-center justify-between
            text-sm text-neutral-300
            transition-colors duration-300
            hover:text-[#E9C886]
          "
        >
          <span>{link.label}</span>

          <ChevronRightIcon
            className="
              size-4
              opacity-0
              -translate-x-1
              transition-all duration-300
              group-hover:translate-x-0
              group-hover:opacity-100
            "
          />
        </a>
      </li>
    );
  }

  return (
    <li>
      <Link
        to={link.href ?? "/"}
        className="
          group flex items-center justify-between
          text-sm text-neutral-300
          transition-colors duration-300
          hover:text-[#E9C886]
        "
      >
        <span>{link.label}</span>

        <ChevronRightIcon
          className="
            size-4
            opacity-0
            -translate-x-1
            transition-all duration-300
            group-hover:translate-x-0
            group-hover:opacity-100
          "
        />
      </Link>
    </li>
  );
};

const Footer = () => {
  return (
    <footer
      className="
        w-full
        border-t border-[#2A2A2A]
        bg-[#0D0D0D]
        text-neutral-200
        text-left
      "
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div
          className="
            grid grid-cols-1
            gap-12
            py-16
            sm:grid-cols-2
            lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]
            lg:py-20
          "
        >
          <div className="flex flex-col">
            <Link
              to="/"
              className="group inline-flex w-fit items-center"
            >
              <img
                src="/logo.png"
                alt="Alma's Steps"
                className="h-24 w-auto"
              />
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-6 text-neutral-400">
              Pavimentos, rodapiés, perfiles, paneles decorativos y
              jardines verticales para proyectos modernos y exigentes.
            </p>
          </div>

          <div>
            <h3
              className="
                mb-5
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#E9C886]
              "
            >
              Navegación
            </h3>

            <ul className="space-y-3">
              {navigationLinks.map((link) => (
                <FooterLinkItem
                  key={link.label}
                  link={link}
                />
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="
                mb-5
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#E9C886]
              "
            >
              Información
            </h3>

            <ul className="space-y-3">
              {helpLinks.map((link) => (
                <FooterLinkItem
                  key={link.label}
                  link={link}
                />
              ))}
            </ul>
          </div>

          <div>
            <h3
              className="
                mb-5
                text-xs
                font-semibold
                uppercase
                tracking-[0.18em]
                text-[#E9C886]
              "
            >
              Síguenos
            </h3>

            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <FooterLinkItem
                  key={link.label}
                  link={link}
                />
              ))}
            </ul>
          </div>
        </div>

        <div
          className="
            flex flex-col
            gap-4
            border-t border-[#2A2A2A]
            py-6
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p className="text-xs text-neutral-500">
            © {new Date().getFullYear()} Alma's Steps. Todos los
            derechos reservados.
          </p>

          <div className="flex items-center gap-5 text-xs text-neutral-500">
            <Link
              to="/privacidad"
              className="transition-colors hover:text-neutral-300"
            >
              Privacidad
            </Link>

            <span className="h-3 w-px bg-[#2A2A2A]" />

            <Link
              to="/cookies"
              className="transition-colors hover:text-neutral-300"
            >
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;