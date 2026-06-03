import { Mail, Linkedin, Github } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <h2 className="text-2xl sm:text-3xl font-semibold mb-3 sm:mb-4 text-foreground">Get In Touch</h2>
      <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-12 max-w-[600px]">
        Interested in working together or have a question? Feel free to reach out.
      </p>

      <div className="max-w-[600px] space-y-4 sm:space-y-6">
        <a
          href="mailto:mangipudiprashanth10@gmail.com"
          className="flex items-center gap-3 sm:gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-medium text-foreground">Email</h3>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">mangipudiprashanth10@gmail.com</p>
          </div>
        </a>

        <a
          href="https://www.linkedin.com/in/prashanthmangipudi/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-medium text-foreground">LinkedIn</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Connect with me professionally</p>
          </div>
        </a>

        <a
          href="https://github.com/prashanthm07"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 sm:gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <Github className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-medium text-foreground">GitHub</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Check out my open source work</p>
          </div>
        </a>
      </div>
    </section>
  );
}
