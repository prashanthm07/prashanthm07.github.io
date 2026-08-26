import { Code2, Cloud, Bot, Wrench } from 'lucide-react';

export function WhatIBuild() {
  const capabilities = [
    {
      icon: Code2,
      title: 'Full Stack Applications',
      description: 'Production-grade applications with modern frontend and backend architectures.',
    },
    {
      icon: Cloud,
      title: 'Cloud Native Systems',
      description: 'Microservices, containers, CI/CD, observability, and scalable deployments.',
    },
    {
      icon: Bot,
      title: 'AI-Powered Platforms',
      description: 'Agentic workflows, RAG systems, MCP servers, AI assistants, and automation platforms.',
    },
    {
      icon: Wrench,
      title: 'Developer Tooling',
      description: 'Internal tools, automation frameworks, APIs, and productivity systems.',
    },
  ];

  return (
    <section id="what-i-build" className="section-rule max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div>
          <div className="eyebrow text-primary mb-3">01 / CAPABILITIES</div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-foreground">What I Build</h2>
        </div>
        <p className="max-w-[340px] text-sm text-muted-foreground leading-relaxed">
          Systems designed to stay useful after the demo ends.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-border">
        {capabilities.map((item, index) => (
          <div key={item.title} className="group min-h-[220px] p-6 sm:p-8 bg-card/70 border-r border-b border-border hover:bg-accent/40 transition-colors">
            <div className="flex items-start justify-between gap-4 mb-10">
              <span className="font-mono text-sm text-primary">0{index + 1}</span>
              <item.icon className="w-6 h-6 text-primary group-hover:rotate-6 transition-transform" />
            </div>
            <h3 className="text-xl font-medium mb-2 text-foreground">{item.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
