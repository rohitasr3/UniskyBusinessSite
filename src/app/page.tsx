import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { WhyUniskySection } from "@/components/sections/WhyUniskySection";
import { VideoGallerySection } from "@/components/sections/VideoGallerySection";
import { ImageGallerySection } from "@/components/sections/ImageGallerySection";
import { DownloadAppSection } from "@/components/sections/DownloadAppSection";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * UNISKY Redesigned Corporate Website:
 * ~70% White/Light (#FFFFFF / #F8F8F6) · ~20% Black/Dark (#111111) · ~10% Yellow (#FDC403)
 *
 * Sections:
 * 01. Hero (#F8F8F6 + Three.js 3D Eagle derived from supplied logo)
 * 02. About Unisky (#FFFFFF — Company, Story, Vision, Mission)
 * 03. Why Unisky (#111111 — 4 interactive pillars)
 * 04. Inside Unisky Video Gallery (#F8F8F6 — categories, popup player, Load More)
 * 05. Moments Image Gallery (#FFFFFF — masonry grid & fullscreen lightbox)
 * 06. Download App (#111111 — interactive smartphone mockup & configurable store links)
 * 07. Contact (#F8F8F6 — inquiry form & configurable corporate details)
 * Footer & Legal Navigation (#FFFFFF)
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <WhyUniskySection />
      <VideoGallerySection />
      <ImageGallerySection />
      <DownloadAppSection />
      <ContactSection />
    </>
  );
}
