'use client'

import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const socialLinks = [
    {
      icon: Github,
      href: 'https://github.com/programmingGod-byte',
      label: 'GitHub',
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/privacyismyth',
      label: 'LinkedIn',
    },
    {
      icon: Mail,
      href: 'mailto:shivam.kumar262200628@gmail.com',
      label: 'Email',
    },
  ]

  return (
    <footer className="border-t border-border bg-background/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">About</h3>
            <p className="text-sm text-gray-700 leading-relaxed">
              Full-stack engineer building high-performance systems and elegant user experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Navigation</h3>
            <nav className="space-y-2">
              {['About', 'Skills', 'Experience', 'Projects', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block text-sm text-gray-700 hover:text-primary transition-colors"
                >
                  {item}
                </a>
              ))}
            </nav>
          </div>

          {/* Social Links */}
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-primary uppercase tracking-wider">Connect</h3>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="p-2 rounded-lg bg-white hover:bg-primary/10 text-gray-700 hover:text-primary transition-colors border border-gray-200"
                  >
                    <Icon size={20} />
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-300 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-gray-700">
          <p>&copy; {currentYear} Shivam Kumar. All rights reserved.</p>
          <a
            href="#"
            className="flex items-center gap-1 hover:text-primary transition-colors"
          >
            Designed & Built with Next.js
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </footer>
  )
}
