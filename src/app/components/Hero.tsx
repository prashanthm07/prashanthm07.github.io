import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  const signalStreams = [
    '0110 1010 0011 1101',
    'const agent = ready',
    '1011 0100 1110 0101',
    'ship() / observe() / repeat()',
    '0101 1100 0010 1011',
    'memory.persist(true)',
    '1100 0111 1001 0010',
    'build > test > deploy',
  ];

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative max-w-[1200px] mx-auto overflow-hidden px-4 sm:px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
      <div className="hero-streams" aria-hidden="true">
        {signalStreams.map((stream, index) => (
          <span key={stream} className={`hero-stream hero-stream-${index + 1}`}>
            {`${stream}\n${stream}\n${stream}\n${stream}`}
          </span>
        ))}
      </div>

      <div className="relative z-10 max-w-[980px]">
        <div className="eyebrow hero-reveal hero-delay-1 flex items-center gap-2 text-primary mb-5">
          <span className="status-pulse" aria-hidden="true" />
          FULL STACK ENGINEER / AI BUILDER
        </div>
        <h1 className="hero-reveal hero-delay-2 max-w-[900px] text-5xl sm:text-7xl font-semibold mb-6 text-foreground leading-[0.98] tracking-tight">
          I build software that does the work.
        </h1>

        <p className="hero-reveal hero-delay-3 max-w-[680px] text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-10 leading-relaxed">
          Production systems, cloud-native platforms, and AI workflows for teams turning ambitious ideas into useful tools.
        </p>

        <div className="hero-reveal hero-delay-4 flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 sm:mb-16">
          <button
            onClick={() => scrollToSection('what-i-build')}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:translate-y-[-2px] transition-transform flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            to="/blog"
            className="px-6 py-3 border border-foreground rounded-md hover:bg-foreground hover:text-background transition-colors text-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Read Blog
          </Link>
        </div>

        <div className="hero-reveal hero-delay-5 section-rule pt-5">
          <h2 className="eyebrow text-muted-foreground mb-4">CURRENTLY WORKING WITH</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-5 sm:gap-8">
            <div>
              <h3 className="eyebrow text-muted-foreground mb-2">Backend</h3>
              <div className="space-y-1">
                {['Java', 'Spring Boot', 'Node.js', 'FastAPI'].map((tech) => (
                  <div key={tech} className="text-sm text-foreground">
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="eyebrow text-muted-foreground mb-2">Frontend</h3>
              <div className="space-y-1">
                {['React', 'Next.js', 'TypeScript'].map((tech) => (
                  <div key={tech} className="text-sm text-foreground">
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="eyebrow text-muted-foreground mb-2">Cloud</h3>
              <div className="space-y-1">
                {['AWS', 'Docker', 'Kubernetes'].map((tech) => (
                  <div key={tech} className="text-sm text-foreground">
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="eyebrow text-muted-foreground mb-2">AI</h3>
              <div className="space-y-1">
                {['OpenAI', 'Bedrock', 'MCP', 'RAG'].map((tech) => (
                  <div key={tech} className="text-sm text-foreground">
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
