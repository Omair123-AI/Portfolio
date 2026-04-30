export default function About() {
  return (
    <section id="about" className="section bg-[var(--secondary)]">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-8">About Me</h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-lg mb-4 text-[var(--muted-foreground)] leading-relaxed">
              I&apos;m a passionate AI developer with a strong focus on building intelligent solutions to real-world problems. I enjoy designing systems that not only work efficiently but also deliver meaningful and user-friendly experiences.
            </p>
            <p className="text-lg mb-4 text-[var(--muted-foreground)] leading-relaxed">
              With a growing expertise in AI technologies and modern development tools, I love creating applications that combine innovation with practicality. My work is driven by curiosity and a constant desire to learn and improve.
            </p>
            <p className="text-lg mb-4 text-[var(--muted-foreground)] leading-relaxed">
              When I&apos;m not working on projects, I spend time exploring new advancements in AI, experimenting with ideas, and sharing knowledge with others.
            </p>
            <p className="text-lg text-[var(--muted-foreground)] leading-relaxed">
              My goal is to develop impactful AI-driven solutions that solve problems, enhance experiences, and create real value.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Projects Completed', value: '7+' },
              { label: 'Years Experience', value: '1+' },
              { label: 'Happy Clients', value: '5+' },
              { label: 'Code Commits', value: '150+' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="card text-center"
              >
                <div className="text-3xl font-bold text-[var(--primary)] mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-[var(--muted-foreground)]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
