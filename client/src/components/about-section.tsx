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
    <section id="about" className="py-20 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="about-heading">
                <span className="text-primary">&lt;</span>About<span className="text-primary">/&gt;</span>
              </h2>
              <div className="font-mono text-sm text-muted-foreground mb-8" data-testid="terminal-prompt">
                $ cat about_tanmay.txt
              </div>
            </div>
            
            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-description-1">
                I'm a passionate full-stack developer with expertise in modern web technologies and mobile app development. 
                My journey in programming started with curiosity and has evolved into a love for creating elegant, 
                efficient solutions to complex problems.
              </p>
              
              <p className="text-lg text-muted-foreground leading-relaxed" data-testid="about-description-2">
                When I'm not coding, you'll find me exploring new technologies, contributing to open-source projects, 
                or expressing my creativity through music. I believe that the best developers are those who combine 
                technical expertise with creative thinking.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {skills.map((skill, index) => (
                <div key={skill.name} className="terminal p-4 text-center" data-testid={`skill-${skill.name.toLowerCase()}`}>
                  <skill.icon className={`text-2xl ${skill.color} mb-2 mx-auto`} />
                  <div className="font-mono text-sm">{skill.name}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="terminal p-6 h-96 font-mono text-sm" data-testid="terminal-window">
              <div className="terminal-header">
                <div className="terminal-dot dot-red"></div>
                <div className="terminal-dot dot-yellow"></div>
                <div className="terminal-dot dot-green"></div>
                <span className="text-muted-foreground ml-2">tanmay@portfolio:~$</span>
              </div>
              <div className="p-4 space-y-2 relative z-10">
                <div className="text-secondary">$ ls -la skills/</div>
                <div className="text-muted-foreground">drwxr-xr-x frontend/</div>
                <div className="text-muted-foreground">drwxr-xr-x backend/</div>
                <div className="text-muted-foreground">drwxr-xr-x mobile/</div>
                <div className="text-muted-foreground">drwxr-xr-x databases/</div>
                <div className="text-muted-foreground">drwxr-xr-x devops/</div>
                <div className="mt-4 text-secondary">$ cat experience.json</div>
                <div className="text-primary">{"{"}</div>
                <div className="ml-4 text-muted-foreground">"years": 3+,</div>
                <div className="ml-4 text-muted-foreground">"projects": 25+,</div>
                <div className="ml-4 text-muted-foreground">"languages": ["JavaScript", "Python", "Swift", "Java"],</div>
                <div className="ml-4 text-muted-foreground">"frameworks": ["React", "Node.js", "Express", "React Native"],</div>
                <div className="ml-4 text-muted-foreground">"passion": "Building amazing things"</div>
                <div className="text-primary">{"}"}</div>
                <div className="mt-4 text-secondary">$ █</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
