import { Server, Monitor, Database, Cloud, Brain } from 'lucide-react';

const skillCategories = [
  {
    icon: Server,
    title: 'Backend',
    skills: ['Java', 'Spring Boot', 'Node.js', 'FastAPI', 'REST APIs'],
  },
  {
    icon: Monitor,
    title: 'Frontend',
    skills: ['React','TypeScript', 'Tailwind CSS', 'Redux'],
  },
  {
    icon: Database,
    title: 'Databases',
    skills: ['PostgreSQL', 'MySQL', 'Redis', 'Oracle'],
  },
  {
    icon: Cloud,
    title: 'DevOps',
    skills: ['AWS', 'Docker', 'Kubernetes', 'Jenkins', 'CI/CD', 'Terraform'],
  },
  {
    icon: Cloud,
    title: 'AWS',
    skills: ['Lambda', 'ECS', 'DynamoDB', 'S3', 'EC2', 'RDS', 'EKS', 'Networking', 'Route53']
  },
  {
    icon: Brain,
    title: 'AI Engineering',
    skills: ['LLMs', 'RAG', 'Vector Databases', 'MCP Servers', 'AI Agents', 'Bedrock', 'LangChain'],
  },
];

export function Skills() {
  return (
    <section id="skills" className="section-rule max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="eyebrow text-primary mb-3">02 / TOOLKIT</div>
      <h2 className="text-2xl sm:text-4xl font-semibold mb-3 text-foreground">Technical Skills</h2>
      <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-12 max-w-[700px]">The tools I reach for when the problem is real.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-border">
        {skillCategories.map((category) => (
          <div key={category.title} className="p-4 sm:p-6 bg-card/60 border-r border-b border-border hover:bg-accent/30 transition-colors">
            <div className="flex items-center gap-3 mb-4 sm:mb-5">
              <category.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
              <h3 className="text-base sm:text-lg font-medium text-foreground">{category.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="px-2 sm:px-3 py-1 bg-muted text-muted-foreground text-xs sm:text-sm rounded-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
