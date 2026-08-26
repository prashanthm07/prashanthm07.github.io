import { Mail, Linkedin, Github } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="section-rule max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="eyebrow text-primary mb-3">04 / SAY HELLO</div>
      <h2 className="text-2xl sm:text-4xl font-semibold mb-3 sm:mb-4 text-foreground">Get In Touch</h2>
      <p className="text-sm sm:text-base text-muted-foreground mb-8 sm:mb-12 max-w-[600px]">
        Interested in working together or have a question? Feel free to reach out.
      </p>

      <div className="max-w-[800px] grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        {/* <a
          href="mailto:email@gmail.com"
          className="flex flex-col items-start gap-4 p-4 sm:p-5 bg-card border border-border rounded-md hover:border-primary hover:-translate-y-1 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <Mail className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-medium text-foreground">Email</h3>
            <p className="text-xs sm:text-sm text-muted-foreground truncate">email@gmail.com</p>
          </div>
        </a> */}

        <a
          href="https://www.linkedin.com/in/prashanthmangipudi/"
          target="https://www.linkedin.com/in/prashanthmangipudi/"
          rel="noopener noreferrer"
          className="flex flex-col items-start gap-4 p-4 sm:p-5 bg-card border border-border rounded-md hover:border-primary hover:-translate-y-1 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
        >
          <Linkedin className="w-5 h-5 sm:w-6 sm:h-6 text-primary flex-shrink-0" />
          <div className="min-w-0">
            <h3 className="text-sm sm:text-base font-medium text-foreground">LinkedIn</h3>
            <p className="text-xs sm:text-sm text-muted-foreground">Connect with me professionally</p>
          </div>
        </a>

        <a
          href="https://github.com/prashanthm07"
          target="https://github.com/prashanthm07"
          rel="noopener noreferrer"
          className="flex flex-col items-start gap-4 p-4 sm:p-5 bg-card border border-border rounded-md hover:border-primary hover:-translate-y-1 transition-all focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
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
