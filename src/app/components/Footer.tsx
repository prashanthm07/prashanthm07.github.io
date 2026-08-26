import { Github, Linkedin, Rss } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-border bg-foreground text-background">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 sm:gap-6">
          <p className="text-xs sm:text-sm text-background/60 text-center md:text-left">
            © {new Date().getFullYear()} Full Stack Engineer. Built using Figma AI. UI Inspired by OpenClaw. All rights reserved.
          </p>

          <div className="flex items-center gap-4 sm:gap-6">
            <a
              href="https://github.com/prashanthm07"
              target="https://github.com/prashanthm07"
              rel="noopener noreferrer"
              className="text-background/60 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded p-1"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/prashanthmangipudi/"
              target="https://www.linkedin.com/in/prashanthmangipudi/"
              rel="noopener noreferrer"
              className="text-background/60 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded p-1"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="/rss"
              className="text-background/60 hover:text-primary transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded p-1"
              aria-label="RSS Feed"
            >
              <Rss className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
