import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";
import heroBackground from "@/assets/hero-bg.jpg";
import maniImage from "@/assets/mani.jpg";

const Hero = () => {
  // rotating roles state
  const roles = ["Web Developer", "Data Scientist", "ML Engineer", "AI Enthusiast"];
  const [roleIndex, setRoleIndex] = useState(0);

  // for role transition animation (fade/slide)
  const [roleVisible, setRoleVisible] = useState(true);
  // for entry animation of the left column
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // trigger entry animation after mount
    const t = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      // animate out
      setRoleVisible(false);
      // after short delay switch role and animate in
      const t = setTimeout(() => {
        setRoleIndex((i) => (i + 1) % roles.length);
        setRoleVisible(true);
      }, 300); // 300ms fade-out duration
      return () => clearTimeout(t);
    }, 1000); // change every 1 second
    return () => clearInterval(id);
  }, []);

  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
  };

  // Download resume PDF placed in public/manirajuresume.pdf
  const handleDownloadResume = async () => {
    try {
      const res = await fetch("/manirajuresume.pdf");
      if (!res.ok) {
        // fallback: open file in new tab
        window.open("/manirajuresume.pdf", "_blank");
        return;
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "C:\Users\MR\Desktop\maniraju-neural-verse-main\src\K_Maniraju_Resume.pdf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Resume download failed:", err);
      window.open("C:\Users\MR\Desktop\maniraju-neural-verse-main\src\K_Maniraju_Resume.pdf", "_blank");
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated Background */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.3,
        }}
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-background/50 via-background/80 to-background" />
      
      {/* Floating Particles */}
      <div className="absolute inset-0 z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-primary/40 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="container mx-auto px-8 z-10 relative">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-start space-x-8">
          {/* Left column: text + CTA */}
          <div
            className={`md:w-2/3 flex-1 text-left space-y-8 pl-4 md:pl-8 pt-6 md:pt-12 transition-all duration-700 ease-out ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
            }`}
          >
            <h1 className="text-5xl md:text-7xl font-bold gradient-text text-glow">
              K. MANIRAJU
            </h1>

            <div>
              <p className="text-2xl md:text-3xl font-semibold text-foreground/90 flex items-center">
                I am a
                <span
                  key={roleIndex}
                  aria-live="polite"
                  className={`ml-3 text-primary font-semibold transition-all duration-300 transform ${
                    roleVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"
                  }`}
                >
                  {roles[roleIndex]}
                </span>
              </p>
            </div>

            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl leading-relaxed transition-opacity duration-700">
              "Transforming Data into Intelligent Decisions — one model at a time."
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-start items-center pt-6">
              <Button 
                variant="hero" 
                size="lg" 
                className="text-lg group"
                onClick={scrollToContact}
              >
                <Mail className="w-5 h-5 group-hover:animate-glow-pulse" />
                Contact Me
              </Button>
              <Button 
                variant="glass"
                size="lg"
                className="text-lg group"
                onClick={handleDownloadResume}
              >
                <Download className="w-5 h-5 group-hover:animate-glow-pulse" />
                Download Resume
              </Button>
            </div>
          </div>

          {/* Right column: image */}
          <div className="md:w-1/3 flex items-center justify-center pt-6 md:pt-0">
            {/* circular container (no border) with overflow-hidden so image can be shifted */}
            <div className="w-56 h-56 md:w-96 md:h-96 rounded-full overflow-hidden shadow-xl">
              <img
                src={maniImage}
                alt="Mani"
                className="w-full h-full object-cover"
                // move the image down inside the circle so the top (hair) is visible
                style={{ objectPosition: "center 15%" }}
              />
            </div>
          </div>
        </div>
      </div>
 
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary/70 rounded-full mt-2 animate-pulse" />
        </div>
      </div>
    </section>
  );
};
 
export default Hero;
