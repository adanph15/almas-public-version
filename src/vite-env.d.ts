/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_FACTURASCRIPTS_URL?: string;
  readonly VITE_FACTURASCRIPTS_TOKEN?: string;

  readonly VITE_FS_TABLE_CATEGORIES?: string;
  readonly VITE_FS_TABLE_PRODUCTS?: string;
  readonly VITE_FS_TABLE_TAGS?: string;
  readonly VITE_FS_TABLE_PRODUCT_TAGS?: string;
  readonly VITE_FS_TABLE_PRODUCT_FEATURES?: string;
  readonly VITE_FS_TABLE_PRODUCT_IMAGES?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
