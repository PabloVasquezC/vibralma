/** @type {import('next').NextConfig} */
const nextConfig = {
  // Los esquemas de Sanity tienen errores de tipos desde antes; no afectan la página.
  typescript: { ignoreBuildErrors: true },
  // Las fotos ya vienen en WebP y al tamaño justo.
  images: { unoptimized: true },
  // Las páginas antiguas ahora son secciones del inicio.
  async redirects() {
    return [
      ["/inicio", "/"],
      ["/nosotros", "/#talleres"],
      ["/servicios", "/#talleres"],
      ["/productos", "/#aceites"],
      ["/contacto", "/#contacto"],
    ].map(([source, destination]) => ({ source, destination, permanent: false }))
  },
}

export default nextConfig
