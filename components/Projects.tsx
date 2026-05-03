export default function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Helmet Detection System',
      description: 'Real-time helmet detection system using YOLO for safety monitoring and object detection.',
      tags: ['Python', 'YOLO', 'Computer Vision', 'OpenCV'],
      link: '#',
    },
    {
      id: 2,
      title: 'Fraud Detection Analysis',
      description: 'Analyzed transaction data to detect fraud using data cleaning, EDA, and feature engineering.',
      tags: ['Python', 'Pandas', 'Data Analysis', 'EDA', 'Visualization'],
      link: '#',
    },
    {
      id: 3,
      title: 'Food Ordering App UI',
      description: 'Designed a modern and user-friendly mobile UI for a food ordering application in Figma.',
      tags: ['Figma', 'UI/UX', 'Mobile Design', 'Prototyping'],
      link: '#',
    }
  ]

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="text-4xl md:text-5xl font-bold mb-12">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <a
              key={project.id}
              href={project.link}
              className="card cursor-pointer group"
            >
              <div className="h-40 bg-[var(--primary-light)] rounded-lg mb-4 flex items-center justify-center">
                <span className="text-[var(--primary)] font-bold">
                  {project.title.slice(0, 2).toUpperCase()}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-[var(--primary)]">
                {project.title}
              </h3>
              <p className="text-[var(--muted-foreground)] mb-4 text-sm leading-relaxed">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-1 text-xs rounded bg-[var(--border)] text-[var(--muted-foreground)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
