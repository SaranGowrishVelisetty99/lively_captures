import Navbar from "@/components/Navbar"
import ContactCard from "@/components/ContactCard"
import SocialPanel from "@/components/SocialPanel"
import HeroSection from "@/components/HeroSection"

export default function Home() {
  return (
    <main className="relative min-h-screen bg-[#ffffff] scroll-smooth">
      <Navbar />
      
      {/* Home Section */}
      <section id="home">
        <div className="h-10 md:h-24" aria-hidden="true" />
        <HeroSection />
      </section>
      
      <div className="h-10 md:h-24" aria-hidden="true" />

      {/* Contact Section */}
      <section id="contact" className="page-wrapper">
        <div className="container">
          <ContactCard />
          <SocialPanel />
        </div>
      </section>

      <footer className="py-10 text-center text-gray-500 text-xs border-t border-zinc-100">
        © 2026 Gowrish. Built with 3D & Code.
      </footer>
    </main>
  )
}