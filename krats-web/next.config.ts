import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",  // <-- İŞTE SİHİRLİ SATIR BU!
  
  /* Diğer ayarlar */
  reactCompiler: true,
  
  // Resimlerin sorunsuz yüklenmesi için bu ayar gereklidir:
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
