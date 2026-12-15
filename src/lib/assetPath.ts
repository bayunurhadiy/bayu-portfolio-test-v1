const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Menambahkan basePath (mis. /bayu-portfolio-test-v1 saat build GitHub Pages)
 * ke path aset lokal agar gambar tetap termuat di sub-path.
 */
export function withBasePath(path: string): string {
  if (!path.startsWith("/") || !BASE_PATH) {
    return path;
  }
  return `${BASE_PATH}${path}`;
}
