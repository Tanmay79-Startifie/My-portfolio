import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  const [typedText, setTypedText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = [
    "Full-Stack Developer",
    "Mobile App Creator",
    "Startup Founder",
    "Music Enthusiast",
    "Problem Solver",
    "Code Architect"
  ];

  useEffect(() => {
    const typeEffect = () => {
      const currentPhrase = phrases[phraseIndex];

      if (isDeleting) {
        setTypedText(currentPhrase.substring(0, charIndex - 1));
        setCharIndex(prev => prev - 1);
      } else {
        setTypedText(currentPhrase.substring(0, charIndex + 1));
        setCharIndex(prev => prev + 1);
      }

      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        setIsDeleting(true);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setPhraseIndex((prev) => (prev + 1) % phrases.length);
      }

      setTimeout(typeEffect, typeSpeed);
    };

    const timeout = setTimeout(typeEffect, 100);
    return () => clearTimeout(timeout);
  }, [charIndex, phraseIndex, isDeleting, phrases]);

  useEffect(() => {
    // Generate code rain effect
    const codeRain = document.querySelector('.code-rain');
    const characters = '01{}[]()<>/\\;:.,!@#$%^&*';

    const createCodeChar = () => {
      const char = document.createElement('div');
      char.className = 'code-char';
      char.textContent = characters[Math.floor(Math.random() * characters.length)];
      char.style.left = Math.random() * 100 + '%';
      char.style.animationDuration = (Math.random() * 3 + 2) + 's';
      char.style.opacity = String(Math.random() * 0.7 + 0.3);

      codeRain?.appendChild(char);

      setTimeout(() => {
        char.remove();
      }, 5000);
    };

    const codeInterval = setInterval(createCodeChar, 200);

    // Generate particle system
    const particleContainer = document.querySelector('.particles');

    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.animationDuration = (Math.random() * 10 + 5) + 's';
      particle.style.animationDelay = Math.random() * 2 + 's';

      particleContainer?.appendChild(particle);

      setTimeout(() => {
        particle.remove();
      }, 15000);
    };

    const particleInterval = setInterval(createParticle, 300);

    return () => {
      clearInterval(codeInterval);
      clearInterval(particleInterval);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-8">
      {/* Particle background */}
      <div className="particles"></div>
      
      {/* Code rain effect */}
      <div className="code-rain"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content Section */}
          <div className="text-center lg:text-left space-y-6 lg:space-y-8">
            <div className="font-mono text-sm sm:text-base lg:text-lg text-muted-foreground" data-testid="whoami-prompt">
              &gt; whoami
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold" data-testid="main-heading">
              <span className="text-foreground">Tanmay</span>{" "}
              <span className="text-primary glow-text">Singhal</span>
            </h1>
            <div className="font-mono text-lg sm:text-xl md:text-2xl text-secondary">
              <span className="typing" data-testid="typed-text">{typedText}</span>
            </div>
            <p className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0" data-testid="hero-description">
              Full-Stack Developer crafting innovative web applications, mobile apps, and digital solutions. 
              Passionate about clean code, modern technologies, and building products that make a difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button
                onClick={() => scrollToSection("projects")}
                className="bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 glow text-sm sm:text-base"
                data-testid="button-view-work"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="border-primary text-primary px-6 sm:px-8 py-3 sm:py-4 font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 text-sm sm:text-base"
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </Button>
            </div>
          </div>

          {/* Image Section */}
          <div className="flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 p-1 float" data-testid="profile-image-container">
                <div className="w-full h-full rounded-full bg-muted/50 border-2 border-dashed border-primary/50 flex items-center justify-center relative overflow-hidden">
                  <div className="text-center space-y-2">
                    <div className="text-4xl sm:text-5xl md:text-6xl text-primary/70" data-testid="profile-placeholder-icon">👨‍💻</div>
                    <div className="text-xs sm:text-sm text-muted-foreground font-mono">Your Photo Here</div>
                  </div>
                  {/* Glow effect overlay */}
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10"></div>
                </div>
              </div>
              {/* Floating code elements around image */}
              <div className="absolute -top-4 -left-4 text-primary font-mono text-lg opacity-50 float" style={{animationDelay: '-1s'}} data-testid="float-code-1">&lt;/&gt;</div>
              <div className="absolute -top-2 -right-6 text-secondary font-mono text-lg opacity-50 float" style={{animationDelay: '-3s'}} data-testid="float-code-2">{'{}'}</div>
              <div className="absolute -bottom-4 -left-6 text-accent font-mono text-lg opacity-50 float" style={{animationDelay: '-2s'}} data-testid="float-code-3">[]</div>
              <div className="absolute -bottom-2 -right-4 text-chart-4 font-mono text-lg opacity-50 float" style={{animationDelay: '-4s'}} data-testid="float-code-4">()</div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating code elements */}
      <div className="absolute top-20 left-10 text-secondary font-mono text-lg opacity-30 float" data-testid="float-element-1">{'}'}</div>
      <div className="absolute top-40 right-20 text-primary font-mono text-lg opacity-30 float" style={{animationDelay: '-2s'}} data-testid="float-element-2">&lt;/&gt;</div>
      <div className="absolute bottom-40 left-20 text-accent font-mono text-lg opacity-30 float" style={{animationDelay: '-4s'}} data-testid="float-element-3">[]</div>
      <div className="absolute bottom-20 right-10 text-secondary font-mono text-lg opacity-30 float" style={{animationDelay: '-1s'}} data-testid="float-element-4">()</div>
    </section>
  );
}
