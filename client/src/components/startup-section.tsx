import { Globe, Smartphone, TrendingUp, Share2, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TypingAnimation } from "./ui/typing-animation";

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
    <section id="startup" className="py-12 sm:py-16 lg:py-20 relative overflow-hidden scroll-mt-20 grid-bg">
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
            <div className="terminal-header bg-foreground/5 border-b border-border/30 p-2 flex items-center">
              <div className="flex space-x-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
              </div>
              <span className="text-muted-foreground text-xs mx-auto font-mono">
                <TypingAnimation text="startup@terminal:~$" speed={30} delay={300} startImmediately={true} className="inline-block" />
              </span>
            </div>
            <div className="terminal p-4 sm:p-6" data-testid="startup-terminal">
              <div className="p-3 sm:p-4 space-y-1 sm:space-y-2 relative z-10 font-mono text-xs sm:text-sm">
                <TypingAnimation 
                  text="$ cat mission.txt" 
                  speed={20} 
                  delay={800}
                  className="text-secondary block"
                />
                <TypingAnimation 
                  text="Making premium digital solutions accessible to every startup and small business, regardless of their budget constraints." 
                  speed={10} 
                  delay={1000}
                  className="text-muted-foreground mt-4 block"
                />
                <TypingAnimation 
                  text="$ ls services/" 
                  speed={20} 
                  delay={2000}
                  className="text-secondary block mt-4"
                />
                <div className="space-y-1">
                  <TypingAnimation 
                    text="✓ Web Development" 
                    speed={10} 
                    delay={2200}
                    className="text-primary block"
                  />
                  <TypingAnimation 
                    text="✓ Mobile Apps" 
                    speed={10} 
                    delay={2400}
                    className="text-primary block"
                  />
                  <TypingAnimation 
                    text="✓ Digital Marketing" 
                    speed={10} 
                    delay={2600}
                    className="text-primary block"
                  />
                  <TypingAnimation 
                    text="✓ Social Media" 
                    speed={10} 
                    delay={2800}
                    className="text-primary block"
                  />
                </div>
                <TypingAnimation 
                  text="$ █" 
                  speed={20} 
                  delay={3000}
                  className="text-secondary block mt-4"
                />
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
