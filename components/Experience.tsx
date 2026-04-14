'use client'

import { Briefcase, Calendar, MapPin } from 'lucide-react'

export default function Experience() {
  const experiences = [
    {
      title: 'Software Engineer Intern',
      company: 'ClimMaTech, IIT Mandi',
      period: 'Apr 2025 - Present',
      location: 'Himachal Pradesh, India',
      description:
        'Architecting intelligent flood monitoring systems with real-time IoT data processing and cloud infrastructure.',
      highlights: [
        'Engineered Electron.js desktop app for flood monitoring system displaying 5+ real-time metrics with live IoT data streaming',
        'Architected serverless AWS backend (Lambda, SQS, S3, RDS) processing sensor events with <2 second end-to-end latency',
        'Shipped Aggah, a React Native mobile app for flood-risk communities with push notifications and full authentication',
        'Launched company branding website climmatech.com using Next.js with live device location visualization',
      ],
      tech: ['Electron.js', 'React Native', 'Next.js', 'AWS', 'PostgreSQL', 'Node.js'],
    },
  ]

  const positions = [
    {
      title: 'Web Development Head',
      organization: 'Ranneeti (Annual Fest, IIT Mandi)',
      description: 'Led development and maintenance of the official fest website',
    },
    {
      title: 'Hospitality Volunteer',
      organization: 'Ranneeti, IIT Mandi',
      description: 'Managed guest logistics and coordination across event duration',
    },
  ]

  return (
    <section id="experience" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll mb-12">
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6 tracking-wide">Professional Experience</h2>
          <p className="text-lg text-gray-700 max-w-2xl font-light">
            Building real-world systems, from serverless cloud infrastructure to mobile applications serving real users.
          </p>
        </div>

        {/* Main Experience */}
        <div className="space-y-8 mb-12">
          {experiences.map((exp, index) => (
            <div key={index} className="animate-on-scroll group">
              <div className="relative pl-8 border-l-2 border-primary/30 hover:border-primary transition-colors">
                <div className="absolute -left-3.5 top-0 w-6 h-6 bg-primary rounded-full border-4 border-background" />

                <div className="space-y-4">
                  <div>
                    <h3 className="text-3xl font-light text-gray-900 tracking-wide">{exp.title}</h3>
                    <p className="text-xl text-primary font-light mt-1">{exp.company}</p>
                  </div>

                  <div className="flex flex-wrap gap-6 text-base text-gray-600 font-light">
                    <div className="flex items-center gap-2">
                      <Calendar size={18} />
                      {exp.period}
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin size={18} />
                      {exp.location}
                    </div>
                  </div>

                  <p className="text-lg text-gray-800 font-light leading-relaxed">{exp.description}</p>

                  <ul className="space-y-3 mt-6">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="text-gray-800 flex gap-3 text-base font-light before:content-['•'] before:text-primary before:font-light before:mr-2 before:text-lg">
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-300">
                    {exp.tech.map((tech, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs bg-primary/10 text-primary rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Positions of Responsibility */}
        <div className="animate-on-scroll">
          <h3 className="text-2xl font-semibold text-foreground mb-6">Positions of Responsibility</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 stagger-container">
            {positions.map((position, index) => (
              <div key={index} className="stagger-item">
                <div className="h-full bg-background/40 border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
                  <div className="flex gap-3 mb-3">
                    <Briefcase className="text-primary flex-shrink-0" size={20} />
                    <div>
                      <h4 className="font-semibold text-foreground">{position.title}</h4>
                      <p className="text-sm text-foreground/60">{position.organization}</p>
                    </div>
                  </div>
                  <p className="text-foreground/70 text-sm">{position.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
