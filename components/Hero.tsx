'use client'

import { Github, Linkedin, Mail, ArrowRight } from 'lucide-react'

export default function Hero() {

  const scrollToProjects = () => {
    const element = document.getElementById('projects')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Background gradient accent */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <div className="space-y-8">
          <h1 className="text-6xl sm:text-8xl font-light text-gray-900 leading-tight tracking-tight animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
            Shivam Kumar
          </h1>
          <p className="text-3xl sm:text-4xl font-light text-primary animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
            Software Engineer & Systems Architect
          </p>
          <p className="text-lg sm:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed font-light animate-fadeInUp" style={{ animationDelay: '0.3s' }}>
            Passionate about building high-performance systems, optimizing cloud infrastructure, and creating elegant solutions to complex problems. IIT Mandi graduate specializing in systems programming and full-stack development.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
          <button
            onClick={scrollToProjects}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-accent transition-colors group"
          >
            View My Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 px-8 py-3 border border-primary text-primary rounded-lg font-medium hover:bg-primary/10 transition-colors"
          >
            Get In Touch
          </a>
        </div>

        <div className="flex justify-center gap-4 pt-8 animate-fadeInUp" style={{ animationDelay: '0.5s' }}>
          <a
            href="https://github.com/programmingGod-byte"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-card hover:bg-primary/10 text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-lg bg-card hover:bg-primary/10 text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:shivam.kumar262200628@gmail.com"
            className="p-3 rounded-lg bg-card hover:bg-primary/10 text-primary transition-colors"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="animate-bounce">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  )
}
