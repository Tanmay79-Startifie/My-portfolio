import { Mic, Music, Piano, Drum } from "lucide-react";

export default function MusicSection() {
  const instruments = [
    {
      icon: Mic,
      name: "Vocals",
      description: "Expressing emotions through voice and melody",
      color: "text-chart-3"
    },
    {
      icon: Music,
      name: "Guitar",
      description: "Crafting rhythms and harmonies on strings",
      color: "text-chart-4"
    },
    {
      icon: Piano,
      name: "Piano",
      description: "Creating beautiful compositions on keys",
      color: "text-chart-5"
    },
    {
      icon: Drum,
      name: "Drums",
      description: "Keeping the beat and driving the rhythm",
      color: "text-secondary"
    }
  ];

  return (
    <section id="music" className="py-12 sm:py-16 lg:py-20 bg-muted/10 scroll-mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12 lg:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6" data-testid="music-heading">
            <span className="text-chart-3">🎵</span> <span className="text-primary">Music</span> <span className="text-chart-5">Passion</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="music-description">
            When I'm not writing code, I'm creating melodies. Music fuels my creativity and brings balance to my technical world.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {instruments.map((instrument, index) => (
            <div 
              key={instrument.name}
              className="music-instrument p-4 sm:p-6 text-center"
              data-testid={`instrument-${instrument.name.toLowerCase()}`}
            >
              <instrument.icon className={`text-3xl sm:text-4xl ${instrument.color} mb-3 sm:mb-4 mx-auto`} />
              <h3 className="text-base sm:text-lg font-semibold text-foreground mb-2">{instrument.name}</h3>
              <p className="text-muted-foreground text-xs sm:text-sm">{instrument.description}</p>
            </div>
          ))}
        </div>

        <div className="terminal p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto" data-testid="music-philosophy-terminal">
          <div className="terminal-header">
            <div className="terminal-dot dot-red"></div>
            <div className="terminal-dot dot-yellow"></div>
            <div className="terminal-dot dot-green"></div>
            <span className="text-muted-foreground ml-2">music@passion:~$</span>
          </div>
          <div className="p-4 sm:p-6 relative z-10">
            <div className="font-mono text-xs sm:text-sm space-y-2">
              <div className="text-secondary">$ cat music_philosophy.md</div>
              <div className="text-muted-foreground mt-3 sm:mt-4 leading-relaxed text-xs sm:text-sm" data-testid="music-philosophy-1">
                "Music and code share the same fundamental principles - pattern, rhythm, structure, and creativity. 
                Both require patience, practice, and passion to master. Just as I debug code to create flawless 
                applications, I fine-tune melodies to create perfect harmonies."
              </div>
              <div className="text-muted-foreground mt-3 sm:mt-4 text-xs sm:text-sm" data-testid="music-philosophy-2">
                Whether I'm performing at local venues or jamming with friends, music keeps me grounded 
                and provides a creative outlet that complements my technical pursuits.
              </div>
              <div className="mt-3 sm:mt-4 text-secondary text-xs sm:text-sm">$ echo "Code + Music = Perfect Harmony" 🎵</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
