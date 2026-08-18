import { useRouteError, Link } from "react-router-dom";

export default function ErrorPage() {
  const error = useRouteError();

  return (
    <section className="flex min-h-screen items-center justify-center bg-[#0D0D0D] px-6">
      <div className="text-center">
        <h1 className="text-5xl font-semibold text-[#F5F5F5]">
          ¡Oops! Algo salió mal
        </h1>

        <p className="mt-4 text-lg text-[#9A9A9A]">
          {error?.statusText || error?.message || "Ha ocurrido un error inesperado"}
        </p>

        <div className="mt-8 space-x-4">
          <Link
            to="/"
            className="inline-block rounded-md bg-[#E9C886] px-8 py-3 font-medium text-black transition-opacity hover:opacity-90"
          >
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  );
}
