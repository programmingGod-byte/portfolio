'use client'

import { ExternalLink, Github } from 'lucide-react'

export default function Projects() {
  const projects = [
    {
      title: 'NanoVaultDB',
      subtitle: 'HFT-Grade Database & Matching Engine',
      description:
        'High-frequency trading database achieving 21.52 ns mean execution latency. Engineered with Zero-Allocation Hot Path using custom Slab Allocators and L1 cache-aligned data structures.',
      longDescription:
        'Orchestrated a high-frequency trading database from scratch in C++20 with native recursive descent SQL parser, B+ Tree indexing, and Linux io_uring for asynchronous kernel-level I/O. Achieved 2.19 IPC and 98.9% branch prediction accuracy.',
      highlights: [
        '21.52 ns mean latency profiled at 100M+ packets',
        'Zero-Allocation Hot Path using Membrane Pools',
        'Custom B+ Tree indexing system',
        '2.19 IPC, 98.9% branch prediction accuracy',
      ],
      tech: ['C++20', 'Linux io_uring', 'Systems Programming', 'Database Design'],
      github: 'https://github.com/programmingGod-byte',
      featured: true,
    },
    {
      title: 'Verigeek',
      subtitle: 'Verilog Learning Platform',
      description:
        'Full-stack learning platform with in-browser Verilog editor, simulator, and rich admin content management. Integrated Razorpay payments and Google OAuth.',
      highlights: [
        '10+ chapter-wise structured modules',
        'In-browser Verilog editor and simulator',
        'Razorpay payment integration',
        'Admin panel for content management',
      ],
      tech: ['React.js', 'Node.js', 'AWS S3', 'Razorpay', 'Google OAuth'],
      link: 'https://verigeek.xyz',
      featured: true,
    },
    {
      title: 'GeeksCode',
      subtitle: 'AI-Powered Code Editor for Competitive Programming',
      description:
        'Desktop code editor for competitive programmers with integrated terminal, Codeforces problem explorer, and AI-powered code suggestions.',
      highlights: [
        'Custom editor with sub-100ms feedback loop',
        '2000+ Codeforces problems with automated test cases',
        'AI-powered code suggestions and debugging',
        '~30% reduction in average solution time',
      ],
      tech: ['Electron.js', 'React', 'Node.js', 'AI Integration'],
      github: 'https://github.com/programmingGod-byte',
      featured: true,
    },
    {
      title: 'Redis-like Cache Server',
      subtitle: 'In-Memory Key-Value Store',
      description: 'High-performance in-memory cache server with multi-client support and O(1) average get/set operations.',
      highlights: [
        'Custom hashmap with open-addressing linear probing',
        'O(1) average get/set on 1M+ keys',
        'Multi-client TCP server with event loop',
        '500+ concurrent connections',
      ],
      tech: ['C', 'TCP/IP Sockets', 'Data Structures'],
      github: 'https://github.com/programmingGod-byte',
    },
  ]

  return (
    <section id="projects" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll mb-12">
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6 tracking-wide">Featured Projects</h2>
          <p className="text-lg text-gray-700 max-w-2xl font-light">
            A selection of projects showcasing full-stack development, systems programming, and innovative problem-solving.
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div key={index} className="animate-on-scroll group">
              <div
                className={`rounded-xl border transition-all duration-300 overflow-hidden ${
                  project.featured
                    ? 'border-primary/50 bg-white hover:border-primary shadow-lg'
                    : 'border-gray-200 bg-white/80 hover:border-primary/50 shadow-md hover:shadow-lg'
                }`}
              >
                <div className="p-8 sm:p-10 space-y-5">
                  <div>
                    <h3 className="text-3xl font-light text-gray-900 group-hover:text-primary transition-colors tracking-wide">
                      {project.title}
                    </h3>
                    <p className="text-xl text-primary font-light mt-2">{project.subtitle}</p>
                  </div>

                  <p className="text-lg text-gray-800 font-light leading-relaxed">{project.description}</p>

                  {project.longDescription && (
                    <p className="text-gray-700 text-base italic font-light border-l-3 border-primary/50 pl-5 py-2 bg-primary/5 rounded-r">
                      {project.longDescription}
                    </p>
                  )}
                
                  {project.highlights && (
                    <ul className="space-y-3 mt-6">
                      {project.highlights.map((highlight, i) => (
                        <li
                          key={i}
                          className="text-gray-800 text-base font-light flex gap-3 before:content-['✓'] before:text-primary before:font-light before:text-lg"
                        >
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex flex-wrap gap-2 pt-2">
                    {project.tech.map((tech, i) => (
                      <span key={i} className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-3 pt-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-foreground/70 hover:text-primary transition-colors"
                      >
                        <Github size={16} />
                        GitHub
                      </a>
                    )}
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 text-sm text-foreground/70 hover:text-primary transition-colors"
                      >
                        <ExternalLink size={16} />
                        Visit Site
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
