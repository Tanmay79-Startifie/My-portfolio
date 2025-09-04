import { useEffect, useRef, useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { FaReact, FaNodeJs, FaPython, FaJava, FaSwift } from "react-icons/fa";
import { SiTypescript, SiJavascript, SiCplusplus, SiKotlin, SiDart } from "react-icons/si";

// Matrix chars
const CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const PHRASES = [
  "Full-Stack Developer",
  "Mobile App Creator",
  "Startup Founder",
  "Music Enthusiast",
  "Problem Solver",
  "Code Architect",
];

export default function HeroSection() {
  // --- typing effect ---
  const [typedText, setTypedText] = useState("");
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const charIndexRef = useRef(0);
  const animationRef = useRef<number>();

  const typeEffect = useCallback(() => {
    const currentPhrase = PHRASES[phraseIndex];

    if (isDeleting) {
      charIndexRef.current--;
      setTypedText(currentPhrase.substring(0, charIndexRef.current));
    } else {
      charIndexRef.current++;
      setTypedText(currentPhrase.substring(0, charIndexRef.current));
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndexRef.current === currentPhrase.length) {
      typeSpeed = 2000;
      setIsDeleting(true);
    } else if (isDeleting && charIndexRef.current === 0) {
      setIsDeleting(false);
      setPhraseIndex((prev) => (prev + 1) % PHRASES.length);
    }

    animationRef.current = window.setTimeout(typeEffect, typeSpeed);
  }, [phraseIndex, isDeleting]);

  useEffect(() => {
    animationRef.current = window.setTimeout(typeEffect, 100);
    return () => {
      if (animationRef.current) window.clearTimeout(animationRef.current);
    };
  }, [typeEffect]);

  // --- MATRIX CANVAS (high-perf) ---
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    let raf = 0;

    // Config
    const CONFIG = {
      fontSize: 18, // px per glyph
      trailAlpha: 0.08, // fade speed (0..1)
      glow: true,
      density: 1.0, // 0..1
      speedMin: 0.8, // rows/frame
      speedMax: 1.8,
      rainbow: false,
      color: { h: 120, s: 100, l: 55 }, // Matrix green
    };

    const PALETTES = [
      { name: "Matrix Green", h: 120, s: 100, l: 55 },
      { name: "Cyber Blue", h: 200, s: 100, l: 60 },
      { name: "Neon Pink", h: 320, s: 100, l: 62 },
      { name: "Amber", h: 45, s: 100, l: 58 },
      { name: "Ice", h: 180, s: 100, l: 70 },
    ];
    let paletteIndex = 0;

    let width = 0,
      height = 0,
      columns = 0;
    let drops: number[] = [];
    let speeds: number[] = [];

    const dpr = Math.max(1, window.devicePixelRatio || 1);

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      ctx.textBaseline = "top";
      ctx.font = `${CONFIG.fontSize}px monospace`;

      columns = Math.floor(width / CONFIG.fontSize);
      drops = new Array(columns);
      speeds = new Array(columns);
      for (let i = 0; i < columns; i++) {
        drops[i] = Math.floor(Math.random() * (height / CONFIG.fontSize));
        speeds[i] = CONFIG.speedMin + Math.random() * (CONFIG.speedMax - CONFIG.speedMin);
      }
      // prime
      ctx.fillStyle = "#000";
      ctx.fillRect(0, 0, width, height);
    }

    function hsla(h: number, s: number, l: number, a = 1) {
      return `hsla(${h}, ${s}%, ${l}%, ${a})`;
    }

    function colorForColumn(i: number, lead = false) {
      let h = CONFIG.color.h;
      if (CONFIG.rainbow) {
        h = (i / Math.max(columns, 1)) * 360 + performance.now() * 0.02;
      }
      const lBoost = lead ? 18 : 0;
      return hsla(h % 360, CONFIG.color.s, Math.min(CONFIG.color.l + lBoost, 85));
    }

    function resetColumn(i: number) {
      drops[i] = 0;
      speeds[i] = CONFIG.speedMin + Math.random() * (CONFIG.speedMax - CONFIG.speedMin);
    }

    function step() {
      if (!pausedRef.current) {
        // fade trail
        ctx.fillStyle = `rgba(0,0,0,${CONFIG.trailAlpha})`;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < columns; i++) {
          if (Math.random() > CONFIG.density) {
            drops[i] += speeds[i];
            if (drops[i] * CONFIG.fontSize > height + CONFIG.fontSize * 10) resetColumn(i);
            continue;
          }

          const x = i * CONFIG.fontSize;
          const y = drops[i] * CONFIG.fontSize;

          if (CONFIG.glow) {
            ctx.shadowColor = colorForColumn(i, true);
            ctx.shadowBlur = 8;
          } else {
            ctx.shadowBlur = 0;
          }

          ctx.fillStyle = colorForColumn(i, true);
          const glyph = CHARS[Math.floor(Math.random() * CHARS.length)];
          ctx.fillText(glyph, x, y);

          // faint ghost
          ctx.shadowBlur = 0;
          ctx.fillStyle = hsla(CONFIG.color.h, CONFIG.color.s, Math.max(CONFIG.color.l - 10, 30), 0.35);
          ctx.fillText(glyph, x, y - CONFIG.fontSize);

          drops[i] += speeds[i];
          if (y > height && Math.random() > 0.975) resetColumn(i);
        }
      }
      raf = requestAnimationFrame(step);
    }

    // keyboard controls
    function onKey(e: KeyboardEvent) {
      switch (e.key) {
        case " ":
          pausedRef.current = !pausedRef.current;
          break;
        case "c":
        case "C":
          paletteIndex = (paletteIndex + 1) % PALETTES.length;
          CONFIG.color = { ...PALETTES[paletteIndex] };
          break;
        case "r":
        case "R":
          CONFIG.rainbow = !CONFIG.rainbow;
          break;
        case "g":
        case "G":
          CONFIG.glow = !CONFIG.glow;
          break;
        case "[":
          CONFIG.fontSize = Math.max(10, CONFIG.fontSize - 2);
          resize();
          break;
        case "]":
          CONFIG.fontSize = Math.min(42, CONFIG.fontSize + 2);
          resize();
          break;
        case "-":
          CONFIG.speedMin = Math.max(0.2, CONFIG.speedMin - 0.2);
          CONFIG.speedMax = Math.max(CONFIG.speedMin + 0.2, CONFIG.speedMax - 0.2);
          break;
        case "+":
        case "=":
          CONFIG.speedMax = Math.min(4.0, CONFIG.speedMax + 0.2);
          CONFIG.speedMin = Math.min(CONFIG.speedMax - 0.2, CONFIG.speedMin + 0.1);
          break;
        default:
          break;
      }
    }

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    window.addEventListener("keydown", onKey);
    resize();
    raf = requestAnimationFrame(step);

    return () => {
      window.removeEventListener("keydown", onKey);
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 100;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
    }
  };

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
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 pb-16"
    >
      {/* Matrix Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
        style={{ background: "black" }}
        aria-hidden
      />

      {/* Subtle dark overlay to keep text readable */}
      <div className="absolute inset-0 bg-black/20" aria-hidden />

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left space-y-6 lg:space-y-8">
            <div className="font-mono text-sm sm:text-base lg:text-lg text-muted-foreground" data-testid="whoami-prompt">
              &gt; whoami
            </div>
            <h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold"
              data-testid="main-heading"
            >
              <span className="text-foreground">Tanmay</span>{" "}
              <span className="text-primary glow-text">Singhal</span>
            </h1>
            <div className="font-mono text-lg sm:text-xl md:text-2xl text-secondary">
              <span className="typing" data-testid="typed-text">
                {typedText}
              </span>
            </div>
            <p
              className="text-base sm:text-lg lg:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0"
              data-testid="hero-description"
            >
              Full-Stack Developer crafting innovative web applications, mobile apps, and digital
              solutions. Passionate about clean code, modern technologies, and building products that
              make a difference.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button
                onClick={() => scrollToSection("projects")}
                className="bg-primary text-primary-foreground px-6 sm:px-8 py-3 sm:py-4 font-semibold hover:bg-primary/90 transition-all duration-300 hover:scale-105 glow text-sm sm:text-base"
                data-testid="button-view-work"
              >
                View My Work
              </Button>
              <Button
                variant="outline"
                onClick={() => scrollToSection("contact")}
                className="border-primary text-primary px-6 sm:px-8 py-3 sm:py-4 font-semibold hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-105 text-sm sm:text-base"
                data-testid="button-get-in-touch"
              >
                Get In Touch
              </Button>
            </div>
          </div>

          {/* Right: Avatar blob + floating bits */}
          <div className="flex justify-center lg:justify-end order-first lg:order-last">
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 border-2 border-primary/30 p-1 animate-[float_6s_ease-in-out_infinite]">
                <div className="w-full h-full rounded-full bg-muted/50 border-2 border-dashed border-primary/50 flex items-center justify-center relative overflow-hidden">
                  <img 
                    src="/images/Tanmay01.jpg" 
                    alt="Tanmay Singhal" 
                    className="w-full h-full object-cover rounded-full"
                    data-testid="profile-image"
                  />
                  <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/10 via-transparent to-secondary/10" />
                </div>
              </div>
              <div className="absolute -top-4 -left-4 text-primary font-mono text-lg opacity-50 animate-[float_7s_ease-in-out_infinite_-1s]">
                &lt;/&gt;
              </div>
              <div className="absolute -top-2 -right-6 text-secondary font-mono text-lg opacity-50 animate-[float_7s_ease-in-out_infinite_-3s]">
                {"{}"}
              </div>
              <div className="absolute -bottom-4 -left-6 text-accent font-mono text-lg opacity-50 animate-[float_7s_ease-in-out_infinite_-2s]">
                []
              </div>
              <div className="absolute -bottom-2 -right-4 text-chart-4 font-mono text-lg opacity-50 animate-[float_7s_ease-in-out_infinite_-4s]">
                ()
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient floaters */}
      <div className="absolute top-20 left-10 text-secondary font-mono text-lg opacity-30 animate-[float_8s_ease-in-out_infinite]">
        {"}"}
      </div>
      <div className="absolute top-40 right-20 text-primary font-mono text-lg opacity-30 animate-[float_8s_ease-in-out_infinite_-2s]">
        &lt;/&gt;
      </div>
      <div className="absolute bottom-40 left-20 text-accent font-mono text-lg opacity-30 animate-[float_8s_ease-in-out_infinite_-4s]">
        []
      </div>
      <div className="absolute bottom-20 right-10 text-secondary font-mono text-lg opacity-30 animate-[float_8s_ease-in-out_infinite_-1s]">
        ()
      </div>
    </section>
  );
}
