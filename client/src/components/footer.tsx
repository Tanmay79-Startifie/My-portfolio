export default function Footer() {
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
    <footer className="py-12 border-t border-border bg-card" data-testid="footer">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="font-mono text-muted-foreground mb-4 md:mb-0" data-testid="copyright">
            &copy; 2024 Tanmay Singhal. <span className="text-primary">console.log('Built with passion');</span>
          </div>
          <div className="flex space-x-6">
            {["home", "about", "projects", "contact"].map((section) => (
              <button
                key={section}
                onClick={() => scrollToSection(section)}
                className="text-muted-foreground hover:text-primary transition-colors capitalize"
                data-testid={`footer-link-${section}`}
              >
                {section}
              </button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
