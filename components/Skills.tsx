'use client'

import { Code, Database, Cloud, Zap } from 'lucide-react'

export default function Skills() {
  const skillCategories = [
    {
      category: 'Languages',
      icon: Code,
      skills: ['C++', 'C', 'JavaScript', 'TypeScript', 'Python'],
    },
    {
      category: 'Frontend & Mobile',
      icon: Zap,
      skills: ['React.js', 'React Native', 'Next.js', 'Electron.js', 'Tailwind CSS'],
    },
    {
      category: 'Backend & Database',
      icon: Database,
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'REST APIs', 'Crow Framework'],
    },
    {
      category: 'Cloud & DevOps',
      icon: Cloud,
      skills: ['AWS (EC2, Lambda, S3, SQS, RDS)', 'Docker', 'Linux', 'VPS', 'Socket Programming'],
    },
  ]

  return (
    <section id="skills" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="animate-on-scroll mb-16">
          <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6 tracking-wide">Technical Skills</h2>
          <p className="text-lg text-gray-700 max-w-2xl font-light leading-relaxed">
            A comprehensive toolkit for building robust, scalable systems from the backend infrastructure to elegant
            user interfaces.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20 stagger-container">
          {skillCategories.map((category, index) => {
            const Icon = category.icon
            return (
              <div key={index} className="stagger-item group">
                <div className="h-full bg-white hover:bg-primary/5 border border-gray-200 hover:border-primary/30 rounded-xl p-8 transition-all duration-300 shadow-md hover:shadow-lg">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="p-3 bg-primary/15 rounded-lg text-primary group-hover:bg-primary/25 transition-colors">
                      <Icon size={28} />
                    </div>
                    <h3 className="text-2xl font-light text-gray-900">{category.category}</h3>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <span
                        key={skillIndex}
                        className="px-4 py-2 bg-primary/10 text-primary text-base font-light rounded-full hover:bg-primary/20 transition-colors border border-primary/20"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Expertise Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-on-scroll">
          <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h4 className="text-3xl font-light text-primary mb-4 tracking-wide">21.52 ns</h4>
            <p className="text-lg font-light text-gray-900 mb-3">Mean Latency</p>
            <p className="text-gray-700 leading-relaxed font-light">High-frequency trading system (NanoVaultDB) with nanosecond-level execution performance</p>
          </div>
          <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h4 className="text-3xl font-light text-primary mb-4 tracking-wide">500+</h4>
            <p className="text-lg font-light text-gray-900 mb-3">Concurrent Connections</p>
            <p className="text-gray-700 leading-relaxed font-light">Redis-like distributed cache server supporting thousands of simultaneous client connections</p>
          </div>
          <div className="bg-white rounded-xl p-8 border border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300">
            <h4 className="text-3xl font-light text-primary mb-4 tracking-wide">2 Seconds</h4>
            <p className="text-lg font-light text-gray-900 mb-3">E2E Latency</p>
            <p className="text-gray-700 leading-relaxed font-light">AWS serverless IoT pipeline processing real-time sensor data with minimal end-to-end delay</p>
          </div>
        </div>
      </div>
    </section>
  )
}
