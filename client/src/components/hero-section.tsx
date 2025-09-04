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
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Particle background */}
      <div className="particles"></div>
      
      {/* Code rain effect */}
      <div className="code-rain"></div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="space-y-8">
          <div className="font-mono text-lg text-muted-foreground mb-4" data-testid="whoami-prompt">
            &gt; whoami
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6" data-testid="main-heading">
            <span className="text-foreground">Tanmay</span>{" "}
            <span className="text-primary glow-text">Singhal</span>
          </h1>
          <div className="font-mono text-xl md:text-2xl text-secondary mb-8">
            <span className="typing" data-testid="typed-text">{typedText}</span>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
            Full-Stack Developer crafting innovative web applications, mobile apps, and digital solutions. 
            Passionate about clean code, modern technologies, and building products that make a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-12">
            <Button
              onClick={() => scrollToSection("projects")}
              className="bg-primary text-primary-foreground px-8 py-4 font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 glow"
              data-testid="button-view-work"
            >
              View My Work
            </Button>
            <Button
              variant="outline"
              onClick={() => scrollToSection("contact")}
              className="border-primary text-primary px-8 py-4 font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105"
              data-testid="button-get-in-touch"
            >
              Get In Touch
            </Button>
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
