// Llamamos a FacturaScripts DIRECTAMENTE desde el navegador. Esto es lo
// mas simple para arrancar en local, pero ten en cuenta: el Token que
// pongas aqui viaja al navegador (Vite expone cualquier variable con
// prefijo VITE_ en el bundle publico) y da permiso de lectura Y ESCRITURA
// sobre TODA tu instalacion de FacturaScripts, no solo sobre el catalogo.
// Cualquiera que abra las devtools puede copiarlo. Vale para desarrollar
// en tu maquina; antes de publicar la tienda en internet, mete un backend
// propio en medio que guarde el token fuera del navegador.

export const FS_URL = import.meta.env.VITE_FACTURASCRIPTS_URL as string | undefined;
export const FS_TOKEN = import.meta.env.VITE_FACTURASCRIPTS_TOKEN as string | undefined;

if (!FS_URL || !FS_TOKEN) {
  console.error(
    "Faltan VITE_FACTURASCRIPTS_URL / VITE_FACTURASCRIPTS_TOKEN en tu .env " +
      "(reinicia `npm run dev` despues de crear/editar el .env)"
  );
}

/** GET a /api/3{path} en tu FacturaScripts, con la cabecera Token puesta. */
export function fsFetch(path: string): Promise<Response> {
  return fetch(`${FS_URL}/api/3${path}`, {
    headers: { Token: FS_TOKEN ?? "" },
  });
}

/** URL publica real de un fichero subido a MyFiles (o null si no hay archivo). */
export function myFilesUrl(filename: string | null | undefined): string | null {
  if (!filename) return null;
  return `${FS_URL}/MyFiles/Public/${encodeURIComponent(filename)}`;
}
