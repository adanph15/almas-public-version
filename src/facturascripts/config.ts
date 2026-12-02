const env = import.meta.env;

export const FS_URL = env.VITE_FACTURASCRIPTS_URL?.replace(/\/+$/, "");
export const FS_TOKEN = env.VITE_FACTURASCRIPTS_TOKEN;

export const FS_TABLES = {
  categories: env.VITE_FS_TABLE_CATEGORIES,
  products: env.VITE_FS_TABLE_PRODUCTS,
  tags: env.VITE_FS_TABLE_TAGS,
  productTags: env.VITE_FS_TABLE_PRODUCT_TAGS,
  productFeatures: env.VITE_FS_TABLE_PRODUCT_FEATURES,
  productImages: env.VITE_FS_TABLE_PRODUCT_IMAGES,
} as const;

export type FsTable = keyof typeof FS_TABLES;

const TABLE_ENV_NAMES: Record<FsTable, string> = {
  categories: "VITE_FS_TABLE_CATEGORIES",
  products: "VITE_FS_TABLE_PRODUCTS",
  tags: "VITE_FS_TABLE_TAGS",
  productTags: "VITE_FS_TABLE_PRODUCT_TAGS",
  productFeatures: "VITE_FS_TABLE_PRODUCT_FEATURES",
  productImages: "VITE_FS_TABLE_PRODUCT_IMAGES",
};

const missing = [
  !FS_URL && "VITE_FACTURASCRIPTS_URL",
  !FS_TOKEN && "VITE_FACTURASCRIPTS_TOKEN",
  ...(Object.keys(FS_TABLES) as FsTable[])
    .filter((key) => !FS_TABLES[key])
    .map((key) => TABLE_ENV_NAMES[key]),
].filter(Boolean);

if (missing.length > 0) {
  console.error(
    `Faltan variables en tu .env: ${missing.join(", ")} ` +
      "(copia .env.example a .env y reinicia `npm run dev`)"
  );
}

export function fsTable(key: FsTable): string {
  const table = FS_TABLES[key];
  if (!table) {
    throw new Error(`Falta ${TABLE_ENV_NAMES[key]} en tu .env`);
  }
  return table;
}

export async function fsFetch(table: FsTable, query = ""): Promise<Response> {
  if (!FS_URL || !FS_TOKEN) {
    throw new Error("Faltan VITE_FACTURASCRIPTS_URL / VITE_FACTURASCRIPTS_TOKEN en tu .env");
  }
  return fetch(`${FS_URL}/api/3/${fsTable(table)}${query}`, {
    headers: { Token: FS_TOKEN },
  });
}

export function fsFileUrl(path: string): string {
  return `${FS_URL}/${path.replace(/^\/+/, "")}`;
}

export function myFilesUrl(filename: string | null | undefined): string | null {
  if (!filename) return null;
  return fsFileUrl(`MyFiles/Public/${encodeURIComponent(filename)}`);
}
