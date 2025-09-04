import { Globe, Smartphone, TrendingUp, Share2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StartupSection() {
  const services = [
    {
      icon: Globe,
      title: "Web Development",
      description: "Custom websites and web applications tailored to your business needs.",
      color: "text-primary"
    },
    {
      icon: Smartphone,
      title: "Mobile Apps",
      description: "iOS and Android applications that engage your customers.",
      color: "text-secondary"
    },
    {
      icon: TrendingUp,
      title: "Digital Marketing",
      description: "SEO, PPC, and content marketing to grow your online presence.",
      color: "text-accent"
    },
    {
      icon: Share2,
      title: "Social Media",
      description: "Complete social media management and strategy development.",
      color: "text-chart-5"
    }
  ];

  return (
    <section id="startup" className="py-12 sm:py-16 lg:py-20 relative overflow-hidden scroll-mt-20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6" data-testid="startup-heading">
            <span className="text-primary">START</span><span className="text-accent">Ifie</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="startup-description">
            Empowering small businesses and startups with premium digital solutions at affordable prices.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center mb-8 sm:mb-12 lg:mb-16">
          <div className="space-y-6 lg:space-y-8">
            <div className="terminal p-4 sm:p-6" data-testid="startup-terminal">
              <div className="terminal-header">
                <div className="terminal-dot dot-red"></div>
                <div className="terminal-dot dot-yellow"></div>
                <div className="terminal-dot dot-green"></div>
                <span className="text-muted-foreground ml-2">startifie@vision:~$</span>
              </div>
              <div className="p-3 sm:p-4 space-y-1 sm:space-y-2 relative z-10 font-mono text-xs sm:text-sm">
                <div className="text-secondary">$ cat mission.txt</div>
                <div className="text-muted-foreground mt-4">
                  "Making premium digital solutions accessible to every startup and small business, 
                  regardless of their budget constraints."
                </div>
                <div className="mt-4 text-secondary">$ ls services/</div>
                <div className="text-primary">✓ Web Development</div>
                <div className="text-primary">✓ Mobile Apps</div>
                <div className="text-primary">✓ Digital Marketing</div>
                <div className="text-primary">✓ Social Media Management</div>
                <div className="text-primary">✓ Brand Identity</div>
                <div className="mt-4 text-secondary">$ █</div>
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:space-y-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground" data-testid="startup-vision-title">
              Building Digital Dreams Into Reality
            </h3>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed" data-testid="startup-vision-1">
              STARTIfie was born from the belief that every business deserves access to high-quality 
              digital solutions. We specialize in creating websites, mobile applications, and digital 
              marketing strategies that help small businesses compete in the digital landscape.
            </p>
            <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed" data-testid="startup-vision-2">
              Our approach combines cutting-edge technology with affordable pricing, ensuring that 
              startups and small businesses can establish a strong online presence without breaking the bank.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {services.map((service, index) => (
            <div 
              key={service.title}
              className="terminal p-4 sm:p-6 text-center hover:scale-105 transition-transform duration-300"
              data-testid={`service-${service.title.toLowerCase().replace(' ', '-')}`}
            >
              <service.icon className={`text-2xl sm:text-3xl ${service.color} mb-3 sm:mb-4 mx-auto`} />
              <h4 className="text-base sm:text-lg font-semibold text-foreground mb-2">{service.title}</h4>
              <p className="text-muted-foreground text-xs sm:text-sm">{service.description}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12 lg:mt-16">
          <Button className="bg-gradient-to-r from-primary to-accent text-white px-6 sm:px-8 py-3 sm:py-4 font-semibold hover:scale-105 transition-all duration-300 glow text-sm sm:text-base" data-testid="button-launch-project">
            <Rocket className="w-4 h-4 mr-2" />
            Launch Your Project with STARTIfie
          </Button>
        </div>
      </div>
    </section>
  );
}
