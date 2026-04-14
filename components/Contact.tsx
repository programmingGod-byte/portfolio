'use client'

import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          timestamp: new Date().toISOString(),
        }),
      })

      if (response.ok) {
        setSubmitted(true)
        setTimeout(() => {
          setSubmitted(false)
          setFormData({ name: '', email: '', message: '' })
        }, 3000)
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Content */}
          <div className="animate-on-scroll space-y-10">
            <div>
              <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6 tracking-wide">Let's Work Together</h2>
              <p className="text-lg text-gray-700 leading-relaxed font-light">
                I'm always interested in hearing about new projects and opportunities. Whether you have a question or
                just want to say hello, feel free to get in touch!
              </p>
            </div>

            <div className="space-y-5">
              <a
                href="mailto:shivam.kumar262200628@gmail.com"
                className="flex items-start gap-5 group p-5 rounded-xl hover:bg-primary/5 transition-colors border border-transparent hover:border-primary/20"
              >
                <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary/20 transition-colors flex-shrink-0">
                  <Mail size={28} />
                </div>
                <div>
                  <h3 className="font-light text-gray-900 text-lg">Email</h3>
                  <p className="text-gray-700 text-base font-light">shivam.kumar262200628@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+919942534071"
                className="flex items-start gap-5 group p-5 rounded-xl hover:bg-primary/5 transition-colors border border-transparent hover:border-primary/20"
              >
                <div className="p-3 bg-primary/10 rounded-lg text-primary group-hover:bg-primary/20 transition-colors flex-shrink-0">
                  <Phone size={28} />
                </div>
                <div>
                  <h3 className="font-light text-gray-900 text-lg">Phone</h3>
                  <p className="text-gray-700 text-base font-light">+91-9942534071</p>
                </div>
              </a>

              <div className="flex items-start gap-5 group p-5 rounded-xl border border-gray-200">
                <div className="p-3 bg-primary/10 rounded-lg text-primary flex-shrink-0">
                  <MapPin size={28} />
                </div>
                <div>
                  <h3 className="font-light text-gray-900 text-lg">Location</h3>
                  <p className="text-gray-700 text-base font-light">Himachal Pradesh, India</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="animate-on-scroll">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-base font-light text-gray-900 mb-3">
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-base font-light text-gray-900 mb-3">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-base font-light text-gray-900 mb-3">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-accent transition-colors group disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitted ? (
                  <>
                    <span>Message Sent!</span>
                  </>
                ) : loading ? (
                  <>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={18} className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
