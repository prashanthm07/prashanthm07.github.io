import { Brain, FileSearch, GitBranch, Database, Bot, Sparkles } from 'lucide-react';

const aiProjects = [
  {
    icon: FileSearch,
    title: 'Resume Review Assistant',
    problem: 'Manual resume screening was time-consuming and inconsistent',
    architecture: 'Claude API + RAG with resume parsing and semantic search',
    tools: ['OpenAI', 'LangChain', 'FastAPI', 'PostgreSQL'],
    outcome: 'Reduced screening time by 70% with consistent evaluation criteria',
  },
  {
    icon: GitBranch,
    title: 'MCP Server for Root Cause Analysis',
    problem: 'Complex debugging across distributed microservices',
    architecture: 'Model Context Protocol server with log aggregation and pattern matching',
    tools: ['MCP', 'Claude', 'Python', 'Elasticsearch'],
    outcome: 'Accelerated incident response from hours to minutes',
  },
  {
    icon: Bot,
    title: 'AI-Powered SDLC Assistant',
    problem: 'Developer onboarding and code review bottlenecks',
    architecture: 'Agentic workflow with code analysis and automated PR reviews',
    tools: ['Bedrock', 'AWS Lambda', 'GitHub API'],
    outcome: 'Reduced code review cycles by 40% and improved code quality',
  },
  {
    icon: Database,
    title: 'RAG Knowledge Platform',
    problem: 'Internal documentation scattered across multiple systems',
    architecture: 'Vector database with semantic search and contextual retrieval',
    tools: ['Pinecone', 'OpenAI Embeddings', 'Next.js'],
    outcome: 'Increased documentation findability and developer productivity',
  },
  {
    icon: Sparkles,
    title: 'Agentic Workflow Automation',
    problem: 'Repetitive manual tasks in deployment pipeline',
    architecture: 'Multi-agent system with task orchestration and error handling',
    tools: ['LangGraph', 'Claude', 'AWS Step Functions'],
    outcome: 'Automated 80% of manual deployment verification steps',
  },
  {
    icon: Brain,
    title: 'Bedrock-based Chat Application',
    problem: 'Need for cost-effective AI integration with AWS ecosystem',
    architecture: 'Serverless architecture using AWS Bedrock and streaming responses',
    tools: ['AWS Bedrock', 'Lambda', 'React', 'DynamoDB'],
    outcome: 'Delivered production-ready AI chat with 99.9% uptime',
  },
];

export function AIWork() {
  return (
    <section id="ai-work" className="bg-muted/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <h2 className="text-2xl sm:text-3xl font-semibold mb-3 sm:mb-4 text-foreground">Building with AI</h2>
        <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-12 max-w-[700px]">
          Real-world AI engineering projects demonstrating practical application of LLMs, RAG systems,
          and agentic workflows in production environments.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
          {aiProjects.map((project) => (
            <div key={project.title} className="p-4 sm:p-6 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors">
              <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
                <div className="p-2 bg-primary/10 rounded-lg flex-shrink-0">
                  <project.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-lg font-medium text-foreground">{project.title}</h3>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <h4 className="text-xs sm:text-sm font-medium text-foreground mb-1">Problem</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.problem}</p>
                </div>

                <div>
                  <h4 className="text-xs sm:text-sm font-medium text-foreground mb-1">AI Architecture</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.architecture}</p>
                </div>

                <div>
                  <h4 className="text-xs sm:text-sm font-medium text-foreground mb-1">Tools Used</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.tools.map((tool) => (
                      <span key={tool} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs sm:text-sm font-medium text-foreground mb-1">Outcome</h4>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{project.outcome}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
