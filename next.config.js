/** @type {import('next').NextConfig} */
// Next.js yapılandırması — statik export
const nextConfig = {
  // Statik HTML üret (`out/` klasörüne)
  output: "export",
  // Görseller için uzak domain gerekirse buraya eklenir
  reactStrictMode: true,
  // Klasör yerine dosya tabanlı URL
  trailingSlash: true,
  // next/image optimizasyonu export modunda kapalı olmalı
  images: {
    unoptimized: true,
  },
};

module.exports = nextConfig;
