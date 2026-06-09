import { Button } from "@/components/ui/button";
import HeroBG from "./../assets/images/hero-bg.webp";

// Configurable constants for background image and section targets
const ABOUT_SECTION_ID = "#about";

const Hero = () => {
  // Smooth scroll to a target section
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.3)), url(${HeroBG})`,
      }}
    >
      {/* Overlay gradient for improved text readability */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50"></div>

      {/* Content Container */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-playfair font-bold text-white mb-6 leading-tight"
        >
          Welcome to <span className="text-primary">Warung Serasa</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="500"
          className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl mx-auto leading-relaxed"
        >
          Warung Serasa, pilihan kuliner sederhana dengan cita rasa istimewa dan harga bersahabat di setiap sajian.

        </p>

        {/* Call-to-action button */}
        <div
          data-aos="fade-up"
          data-aos-delay="1000"
          className="flex justify-center"
        >
          <Button
            size="lg"
            variant="ghost"
            className="bg-transparent border border-white/40 text-white hover:bg-white/10 px-10 py-3 text-lg font-semibold transition-all duration-300"
            onClick={() => scrollToSection(ABOUT_SECTION_ID)}
          >
            Lihat Selengkapnya
          </Button>
        </div>
      </div>

      {/* Scroll indicator to encourage downward navigation */}
      <div
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        data-aos="fade-up"
        data-aos-delay="1500"
      >
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
