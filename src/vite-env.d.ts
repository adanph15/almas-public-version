/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL base de tu FacturaScripts, sin barra final (p. ej. https://erp.tudominio.com). */
  readonly VITE_FACTURASCRIPTS_URL?: string;
  /** Token de la API de FacturaScripts (Admin > API keys). */
  readonly VITE_FACTURASCRIPTS_TOKEN?: string;

  /** Recurso de la API con las categorias de la tienda. */
  readonly VITE_FS_TABLE_CATEGORIES?: string;
  /** Recurso de la API con los productos de la tienda. */
  readonly VITE_FS_TABLE_PRODUCTS?: string;
  /** Recurso de la API con las etiquetas. */
  readonly VITE_FS_TABLE_TAGS?: string;
  /** Recurso de la API que relaciona productos con etiquetas. */
  readonly VITE_FS_TABLE_PRODUCT_TAGS?: string;
  /** Recurso de la API con la ficha tecnica (caracteristicas) de cada producto. */
  readonly VITE_FS_TABLE_PRODUCT_FEATURES?: string;
  /** Recurso de la API con las imagenes de cada producto. */
  readonly VITE_FS_TABLE_PRODUCT_IMAGES?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
