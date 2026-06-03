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
    <section className="max-w-[1200px] mx-auto px-6 py-24 bg-muted/30">
      <h2 className="text-3xl font-semibold mb-12 text-foreground">What I Build</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {capabilities.map((item) => (
          <div key={item.title} className="p-6 bg-card border border-border rounded-lg">
            <item.icon className="w-8 h-8 mb-4 text-primary" />
            <h3 className="text-xl font-medium mb-2 text-foreground">{item.title}</h3>
            <p className="text-muted-foreground leading-relaxed">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
