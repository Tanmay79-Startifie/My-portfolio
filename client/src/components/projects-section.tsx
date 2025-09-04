import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProjectsSection() {
  const projects = [
    {
      id: "gamehub",
      title: "GameHub Platform",
      description: "A comprehensive gaming platform with user management, leaderboards, and real-time multiplayer capabilities.",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["React", "Node.js", "MongoDB"],
      techColors: ["bg-primary/20 text-primary", "bg-secondary/20 text-secondary", "bg-accent/20 text-accent"],
      liveDemo: "#",
      github: "#"
    },
    {
      id: "ecommerce",
      title: "E-Commerce Demo",
      description: "Modern e-commerce platform with cart functionality, payment integration, and responsive design.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Next.js", "Stripe", "Tailwind"],
      techColors: ["bg-primary/20 text-primary", "bg-chart-4/20 text-chart-4", "bg-chart-5/20 text-chart-5"],
      liveDemo: "#",
      github: "#"
    },
    {
      id: "taskflow",
      title: "TaskFlow Mobile",
      description: "Cross-platform productivity app with task management, team collaboration, and offline sync.",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["React Native", "Firebase", "Expo"],
      techColors: ["bg-secondary/20 text-secondary", "bg-accent/20 text-accent", "bg-chart-3/20 text-chart-3"],
      liveDemo: "#",
      github: "#"
    },
    {
      id: "analytics",
      title: "Analytics Dashboard",
      description: "Real-time data visualization platform with interactive charts and automated reporting features.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Vue.js", "D3.js", "Python"],
      techColors: ["bg-primary/20 text-primary", "bg-chart-1/20 text-chart-1", "bg-chart-2/20 text-chart-2"],
      liveDemo: "#",
      github: "#"
    },
    {
      id: "ai-assistant",
      title: "AI Assistant Bot",
      description: "Intelligent chatbot with natural language processing and machine learning capabilities.",
      image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Python", "TensorFlow", "Flask"],
      techColors: ["bg-accent/20 text-accent", "bg-chart-5/20 text-chart-5", "bg-secondary/20 text-secondary"],
      liveDemo: "#",
      github: "#"
    },
    {
      id: "defi-platform",
      title: "DeFi Trading Platform",
      description: "Decentralized finance platform with smart contracts, token swapping, and portfolio tracking.",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      technologies: ["Solidity", "Web3.js", "React"],
      techColors: ["bg-chart-4/20 text-chart-4", "bg-primary/20 text-primary", "bg-chart-3/20 text-chart-3"],
      liveDemo: "#",
      github: "#"
    }
  ];

  return (
    <section id="projects" className="py-12 sm:py-16 lg:py-20 bg-muted/20 scroll-mt-20 grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6" data-testid="projects-heading">
            <span className="text-primary">&lt;</span>Projects<span className="text-primary">/&gt;</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="projects-description">
            A showcase of my recent work, from web applications to mobile apps and everything in between.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div key={project.id} className="project-card p-4 sm:p-6 relative z-10" data-testid={`project-card-${project.id}`}>
              <img 
                src={project.image} 
                alt={`${project.title} interface`}
                className="w-full h-40 sm:h-48 object-cover rounded-lg mb-3 sm:mb-4"
                data-testid={`project-image-${project.id}`}
              />
              
              <div className="space-y-3 sm:space-y-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={tech}
                      className={`${project.techColors[techIndex]} px-3 py-1 rounded-full text-sm font-mono`}
                      data-testid={`tech-tag-${tech.toLowerCase()}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <h3 className="text-lg sm:text-xl font-bold text-foreground" data-testid={`project-title-${project.id}`}>
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground" data-testid={`project-description-${project.id}`}>
                  {project.description}
                </p>
                
                <div className="flex gap-3 sm:gap-4">
                  <a 
                    href={project.liveDemo}
                    className="text-primary hover:text-primary/80 transition-colors flex items-center text-sm sm:text-base"
                    data-testid={`link-demo-${project.id}`}
                  >
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Live Demo
                  </a>
                  <a 
                    href={project.github}
                    className="text-muted-foreground hover:text-foreground transition-colors flex items-center text-sm sm:text-base"
                    data-testid={`link-github-${project.id}`}
                  >
                    <Github className="w-4 h-4 mr-2" />
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8 sm:mt-12 lg:mt-16">
          <Button className="bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 glow text-sm sm:text-base" data-testid="button-view-all-projects">
            <Github className="w-4 h-4 mr-2" />
            View All Projects on GitHub
          </Button>
        </div>
      </div>
    </section>
  );
}
