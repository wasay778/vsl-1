import HeroSection from '@/components/hero-section'
import VslSection from '@/components/vsl-section'
import PortfolioGallery from '@/components/portfolio-gallery'
import AboutMeSection from '@/components/about-me-section'
import CtaSection from '@/components/cta-section'
import Footer from '@/components/footer'
import LoadingScreen from '@/components/loading-screen'

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <main className="w-full overflow-hidden">
        <HeroSection />
        <VslSection />
        <PortfolioGallery />
        <AboutMeSection />
        <CtaSection />
        <Footer />
      </main>
    </>
  )
}
