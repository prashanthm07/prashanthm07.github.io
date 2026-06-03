import { ExternalLink, Github } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    id: 1,
    name: 'E-Commerce Platform',
    description: 'A scalable microservices-based e-commerce system with real-time inventory management.',
    techStack: ['Spring Boot', 'React', 'PostgreSQL', 'Kafka', 'AWS'],
    challenges: 'Handled high-throughput order processing with eventual consistency patterns',
    tags: ['Spring Boot', 'React', 'PostgreSQL', 'Kafka', 'AWS'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
  },
  {
    id: 2,
    name: 'DevOps Dashboard',
    description: 'Internal developer platform for managing CI/CD pipelines and cloud resources.',
    techStack: ['Node.js', 'Next.js', 'Docker', 'Kubernetes'],
    challenges: 'Real-time monitoring with WebSocket integration and complex state management',
    tags: ['Node.js', 'Next.js', 'Docker', 'Kubernetes'],
    github: 'https://github.com',
  },
  {
    id: 3,
    name: 'Analytics Engine',
    description: 'High-performance data processing pipeline for real-time business analytics.',
    techStack: ['FastAPI', 'React', 'MongoDB', 'Redis', 'AWS'],
    challenges: 'Optimized query performance for 10M+ records with proper indexing strategies',
    tags: ['FastAPI', 'React', 'MongoDB', 'Redis', 'AWS'],
    github: 'https://github.com',
    demo: 'https://demo.example.com',
  },
];

export function Projects() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

  const filteredProjects = selectedTag
    ? projects.filter((p) => p.tags.includes(selectedTag))
    : projects;

  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h2 className="text-2xl sm:text-3xl font-semibold mb-3 sm:mb-4 text-foreground">Featured Projects</h2>
      <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 max-w-[700px]">Production systems I've designed and built</p>

      <div className="flex flex-wrap gap-2 mb-6 sm:mb-8">
        <button
          onClick={() => setSelectedTag(null)}
          className={`px-3 sm:px-4 py-2 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
            selectedTag === null
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-accent'
          }`}
        >
          All
        </button>
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 sm:px-4 py-2 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 ${
              selectedTag === tag
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-accent'
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {filteredProjects.map((project) => (
          <div key={project.id} className="p-4 sm:p-6 bg-card border border-border rounded-lg hover:border-primary/50 hover:shadow-lg transition-all">
            <h3 className="text-lg sm:text-xl font-medium mb-2 text-foreground">{project.name}</h3>
            <p className="text-sm sm:text-base text-muted-foreground mb-4 leading-relaxed">{project.description}</p>

            <div className="mb-4">
              <h4 className="text-xs sm:text-sm font-medium text-foreground mb-2">Tech Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.techStack.map((tech) => (
                  <span key={tech} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mb-4">
              <h4 className="text-xs sm:text-sm font-medium text-foreground mb-2">Key Challenges</h4>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.challenges}</p>
            </div>

            <div className="flex gap-3">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
              >
                <Github className="w-4 h-4" />
                Code
              </a>
              {project.demo && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-primary hover:underline focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded"
                >
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
