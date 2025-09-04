import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 100;
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 nav-backdrop">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">
          <div className="text-lg sm:text-xl font-bold font-mono text-primary" data-testid="logo">
            &lt;TS /&gt;
          </div>
          
          <div className="hidden md:flex space-x-4 lg:space-x-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium text-sm lg:text-base"
              data-testid="nav-home"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("about")}
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium text-sm lg:text-base"
              data-testid="nav-about"
            >
              About
            </button>
            <button
              onClick={() => scrollToSection("projects")}
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium text-sm lg:text-base"
              data-testid="nav-projects"
            >
              Projects
            </button>
            <button
              onClick={() => scrollToSection("startup")}
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium text-sm lg:text-base"
              data-testid="nav-startup"
            >
              STARTIfie
            </button>
            <button
              onClick={() => scrollToSection("music")}
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium text-sm lg:text-base"
              data-testid="nav-music"
            >
              Music
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-foreground hover:text-primary transition-colors duration-300 font-medium text-sm lg:text-base"
              data-testid="nav-contact"
            >
              Contact
            </button>
          </div>
          
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(!isOpen)}
              className="text-foreground hover:text-primary"
              data-testid="mobile-menu-toggle"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
        
        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden bg-card border-t border-border">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {["home", "about", "projects", "startup", "music", "contact"].map((section) => (
                <button
                  key={section}
                  onClick={() => scrollToSection(section)}
                  className="block px-3 py-2 text-foreground hover:text-primary transition-colors duration-300 font-medium capitalize w-full text-left"
                  data-testid={`mobile-nav-${section}`}
                >
                  {section === "startup" ? "STARTIfie" : section}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
