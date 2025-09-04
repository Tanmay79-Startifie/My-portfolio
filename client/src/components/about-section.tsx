import { FaReact, FaNodeJs, FaPython, FaJava, FaSwift } from "react-icons/fa";
import { SiTypescript, SiJavascript, SiCplusplus, SiKotlin, SiDart } from "react-icons/si";
import { TypingAnimation } from "./ui/typing-animation";

export default function AboutSection() {
  const languages = [
    { name: "TypeScript", icon: SiTypescript, color: "text-blue-500" },
    { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
    { name: "Python", icon: FaPython, color: "text-blue-400" },
    { name: "Java", icon: FaJava, color: "text-red-500" },
    { name: "C++", icon: SiCplusplus, color: "text-blue-600" },
    { name: "React", icon: FaReact, color: "text-cyan-400" },
    { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
    { name: "Swift", icon: FaSwift, color: "text-orange-500" },
    { name: "Kotlin", icon: SiKotlin, color: "text-purple-500" },
    { name: "Dart", icon: SiDart, color: "text-blue-400" },
  ];

  return (
    <section id="about" className="py-12 sm:py-16 lg:py-20 relative scroll-mt-20 grid-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 lg:mb-6" data-testid="about-heading">
                <span className="text-primary">&lt;</span>About<span className="text-primary">/&gt;</span>
              </h2>
              <div className="font-mono text-xs sm:text-sm text-muted-foreground mb-6 lg:mb-8" data-testid="terminal-prompt">
                <TypingAnimation text="$ cat about_tanmay.txt" speed={30} delay={500} />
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

            <div className="mt-4">
              <h3 className="text-sm sm:text-base font-mono text-muted-foreground mb-4">Languages & Technologies</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
                {languages.map((language) => (
                  <div 
                    key={language.name}
                    className={`group relative p-3 sm:p-4 rounded-lg border border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 cursor-default ${language.color}`}
                    data-testid={`language-${language.name.toLowerCase()}`}
                  >
                    <div className="flex flex-col items-center">
                      <language.icon className="text-2xl sm:text-3xl mb-2 group-hover:scale-110 transition-transform duration-300" />
                      <span className="text-xs sm:text-sm font-medium text-foreground group-hover:font-semibold transition-all">
                        {language.name}
                      </span>
                    </div>
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/5 opacity-0 group-hover:opacity-100 rounded-lg transition-opacity duration-300 -z-10" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="terminal-window bg-background/80 backdrop-blur-sm rounded-lg shadow-lg overflow-hidden border border-border/50 hover:border-primary/30 transition-all duration-300 group">
              <div className="terminal-header bg-foreground/5 border-b border-border/30 p-2 flex items-center">
                <div className="flex space-x-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500"></span>
                </div>
                <span className="text-muted-foreground text-xs mx-auto font-mono">
                  <TypingAnimation text="about@terminal:~$" speed={30} delay={300} startImmediately={true} className="inline-block" />
                </span>
              </div>
              <div className="p-3 sm:p-4 space-y-1 sm:space-y-2 relative z-10">
                <TypingAnimation 
                  text="$ ls -la skills/" 
                  speed={20} 
                  delay={800}
                  className="text-secondary text-xs sm:text-sm block"
                />
                <div className="space-y-1">
                  <TypingAnimation 
                    text="drwxr-xr-x frontend/" 
                    speed={10} 
                    delay={1000}
                    className="text-muted-foreground text-xs sm:text-sm block"
                  />
                  <TypingAnimation 
                    text="drwxr-xr-x backend/" 
                    speed={10} 
                    delay={1200}
                    className="text-muted-foreground text-xs sm:text-sm block"
                  />
                  <TypingAnimation 
                    text="drwxr-xr-x mobile/" 
                    speed={10} 
                    delay={1400}
                    className="text-muted-foreground text-xs sm:text-sm block"
                  />
                  <TypingAnimation 
                    text="drwxr-xr-x databases/" 
                    speed={10} 
                    delay={1600}
                    className="text-muted-foreground text-xs sm:text-sm block"
                  />
                  <TypingAnimation 
                    text="drwxr-xr-x devops/" 
                    speed={10} 
                    delay={1800}
                    className="text-muted-foreground text-xs sm:text-sm block"
                  />
                </div>
                <TypingAnimation 
                  text="$ cat experience.json" 
                  speed={20} 
                  delay={2000}
                  className="text-secondary text-xs sm:text-sm block mt-2 sm:mt-4"
                />
                <TypingAnimation 
                  text="{" 
                  speed={20} 
                  delay={2200}
                  className="text-primary text-xs sm:text-sm block"
                />
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"years": 3+,</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"projects": 25+,</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"languages": ["JavaScript", "Python", "Swift", "Java"],</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"frameworks": ["React", "Node.js", "Express", "React Native"],</div>
                <div className="ml-2 sm:ml-4 text-muted-foreground text-xs sm:text-sm">"passion": "Building amazing things"</div>
                <TypingAnimation 
                  text="}" 
                  speed={20} 
                  delay={2400}
                  className="text-primary text-xs sm:text-sm block"
                />
                <TypingAnimation 
                  text="$ █" 
                  speed={20} 
                  delay={2600}
                  className="text-secondary text-xs sm:text-sm block mt-2 sm:mt-4"
                />
                <div className="mt-2 sm:mt-4 text-secondary text-xs sm:text-sm">$ █</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
