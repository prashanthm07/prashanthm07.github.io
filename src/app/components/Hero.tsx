import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="max-w-[800px]">
        <h1 className="text-4xl sm:text-5xl font-semibold mb-4 sm:mb-6 text-foreground leading-tight">
          Full Stack Engineer building scalable applications and AI-powered solutions.
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 sm:mb-10 leading-relaxed">
          I design and build backend systems, cloud-native applications, developer platforms,
          and AI-powered workflows using modern technologies.
        </p>

        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-12 sm:mb-16">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-all flex items-center justify-center gap-2 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            View Projects
            <ArrowRight className="w-4 h-4" />
          </button>
          <Link
            to="/blog"
            className="px-6 py-3 border border-border rounded-lg hover:bg-accent transition-colors text-center focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
          >
            Read Blog
          </Link>
        </div>

        <div>
          <h2 className="text-sm font-medium text-muted-foreground mb-4 sm:mb-6">Tech Stack</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <h3 className="text-xs font-medium text-muted-foreground mb-2">Backend</h3>
              <div className="space-y-1">
                {['Java', 'Spring Boot', 'Node.js', 'FastAPI'].map((tech) => (
                  <div key={tech} className="text-sm text-foreground">
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-medium text-muted-foreground mb-2">Frontend</h3>
              <div className="space-y-1">
                {['React', 'Next.js', 'TypeScript'].map((tech) => (
                  <div key={tech} className="text-sm text-foreground">
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-medium text-muted-foreground mb-2">Cloud</h3>
              <div className="space-y-1">
                {['AWS', 'Docker', 'Kubernetes'].map((tech) => (
                  <div key={tech} className="text-sm text-foreground">
                    {tech}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-xs font-medium text-muted-foreground mb-2">AI</h3>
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
