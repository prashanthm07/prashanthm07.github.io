export function About() {
  const timeline = [
    {
      year: '2025 - Present',
      title: 'ADP, Senior Member Technical',
      description: 'Leading full stack and AI engineering initiatives',
    },
    {
      year: '2021 - 2025',
      title: 'LTM(eLTI), Senior Software Engineer',
      description: 'Developed scalable backend systems and cloud infrastructure',
    },
  ];

  return (
    <section id="about" className="section-rule bg-muted/35">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="eyebrow text-primary mb-3">03 / THE PERSON BEHIND THE SYSTEMS</div>
        <h2 className="text-2xl sm:text-4xl font-semibold mb-8 sm:mb-10 text-foreground">About Me</h2>

        <div className="max-w-[900px]">
          <p className="text-base sm:text-lg text-muted-foreground mb-4 sm:mb-6 leading-relaxed">
            I'm a Full Stack Software Engineer with 5+ years of experience building production-grade
            applications, cloud-native systems, and AI-powered platforms.
          </p>

          <p className="text-base sm:text-lg text-muted-foreground mb-6 sm:mb-8 leading-relaxed">
            My expertise spans backend development with Java and Spring Boot, modern frontend with React
            and TypeScript, cloud infrastructure on AWS, and cutting-edge AI engineering using LLMs,
            RAG systems, and agentic workflows.
          </p>

          <div className="mb-8 sm:mb-10 border-l-2 border-primary pl-4 sm:pl-5">
            <h3 className="eyebrow text-primary mb-2">Current Focus</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Full Stack Engineering and AI Engineering - building intelligent systems that solve real-world problems
            </p>
          </div>

          <div>
            <h3 className="eyebrow text-primary mb-4 sm:mb-6">Career Timeline</h3>
            <div className="space-y-4 sm:space-y-6">
              {timeline.map((item) => (
                <div key={item.year} className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                  <div className="sm:w-[140px] flex-shrink-0">
                    <span className="text-xs sm:text-sm font-medium text-primary">{item.year}</span>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm sm:text-base font-medium text-foreground mb-1">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
