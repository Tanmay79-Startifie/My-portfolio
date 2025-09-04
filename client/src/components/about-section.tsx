import { FaReact, FaNodeJs, FaPython, FaAndroid, FaDatabase } from "react-icons/fa";
import { SiSwift } from "react-icons/si";

export default function AboutSection() {
  const skills = [
    { icon: FaReact, name: "React", color: "text-primary" },
    { icon: FaNodeJs, name: "Node.js", color: "text-secondary" },
    { icon: FaPython, name: "Python", color: "text-accent" },
    { icon: SiSwift, name: "Swift", color: "text-chart-4" },
    { icon: FaAndroid, name: "Android", color: "text-secondary" },
    { icon: FaDatabase, name: "MongoDB", color: "text-primary" }
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 relative scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6" data-testid="about-heading">
                <span className="text-primary">&lt;</span>About<span className="text-primary">/&gt;</span>
              </h2>
              <div className="font-mono text-xs sm:text-sm text-muted-foreground mb-6 lg:mb-8" data-testid="terminal-prompt">
                $ cat about_tanmay.txt
              </div>
            </div>
            
            <div className="space-y-4 lg:space-y-6">
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed" data-testid="about-description-1">
                I'm a passionate full-stack developer with expertise in modern web technologies and mobile app development. 
                My journey in programming started with curiosity and has evolved into a love for creating elegant, 
                efficient solutions to complex problems.
              </p>
              
              <p className="text-sm sm:text-base lg:text-lg text-muted-foreground leading-relaxed" data-testid="about-description-2">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
                or expressing my creativity through music. I believe that the best developers are those who combine 
                technical expertise with creative thinking.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {skills.map((skill, index) => (
                <div key={skill.name} className="terminal p-3 sm:p-4 text-center" data-testid={`skill-${skill.name.toLowerCase()}`}>
                  <skill.icon className={`text-xl sm:text-2xl ${skill.color} mb-1 sm:mb-2 mx-auto`} />
                  <div className="font-mono text-xs sm:text-sm">{skill.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="terminal p-4 sm:p-6 h-80 sm:h-96 font-mono text-xs sm:text-sm" data-testid="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot dot-red"></div>
                <div className="terminal-dot dot-yellow"></div>
                <div className="terminal-dot dot-green"></div>
                <span className="text-muted-foreground ml-2">tanmay@portfolio:~$</span>
              </div>
              <div className="p-3 sm:p-4 space-y-1 sm:space-y-2 relative z-10">
                <div className="text-secondary text-xs sm:text-sm">$ ls -la skills/</div>
                <div className="text-muted-foreground text-xs sm:text-sm">drwxr-xr-x frontend/</div>
                <div className="text-muted-foreground text-xs sm:text-sm">drwxr-xr-x backend/</div>
                <div className="text-muted-foreground text-xs sm:text-sm">drwxr-xr-x mobile/</div>
                <div className="text-muted-foreground text-xs sm:text-sm">drwxr-xr-x databases/</div>
                <div className="text-muted-foreground text-xs sm:text-sm">drwxr-xr-x devops/</div>
                <div className="mt-2 sm:mt-4 text-secondary text-xs sm:text-sm">$ cat experience.json</div>
                <div className="text-primary text-xs sm:text-sm">{"{"}</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"years": 3+,</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"projects": 25+,</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"languages": ["JavaScript", "Python", "Swift", "Java"],</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"frameworks": ["React", "Node.js", "Express", "React Native"],</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"passion": "Building amazing things"</div>
                <div className="text-primary text-xs sm:text-sm">{"}"}</div>
                <div className="mt-2 sm:mt-4 text-secondary text-xs sm:text-sm">$ █</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
