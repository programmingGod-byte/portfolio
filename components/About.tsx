'use client'

export default function About() {
  return (
    <section id="about" className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left sidebar */}
          <div className="lg:col-span-3 space-y-6">
            <h2 className="text-4xl font-light text-primary tracking-wide">About</h2>
            <div className="space-y-4 text-base font-light">
              <a href="#about" className="block text-gray-700 hover:text-primary transition-colors">
                Overview
              </a>
              <a href="#education" className="block text-gray-700 hover:text-primary transition-colors">
                Education
              </a>
              <a href="#interests" className="block text-gray-700 hover:text-primary transition-colors">
                Interests
              </a>
            </div>
          </div>

          {/* Right content */}
          <div className="lg:col-span-9 animate-on-scroll">
            <div className="space-y-8 text-gray-700 leading-relaxed text-lg font-light">
              <p className="text-gray-900">
                I'm a passionate full-stack software engineer and systems architect from IIT Mandi, with deep expertise
                in building high-performance, scalable systems. My interests span across systems programming, cloud
                infrastructure, and modern web technologies.
              </p>

              <p className="text-gray-800">
                Currently interning as a Software Engineer at ClimMaTech, where I'm architecting intelligent flood
                monitoring systems using AWS serverless infrastructure, real-time IoT data processing, and cross-platform
                mobile applications. I have designed and optimized systems handling terabytes of data with sub-second
                latency requirements.
              </p>

              <p className="text-gray-800">
                Beyond my professional work, I'm passionate about competitive programming, algorithm optimization, and
                creating developer tools that enhance productivity. I believe in writing clean, maintainable code and
                understanding the underlying systems that power modern applications.
              </p>

              <div id="education" className="pt-8 border-t border-gray-300">
                <h3 className="text-2xl font-light text-gray-900 mb-6 tracking-wide">Education</h3>
                <div className="space-y-4">
                  <div className="bg-white/50 p-4 rounded-lg border border-gray-200">
                    <h4 className="font-light text-gray-900">B.Tech in Data Science & Engineering</h4>
                    <p className="text-sm text-gray-600 font-light">Indian Institute of Technology (IIT) Mandi</p>
                    <p className="text-sm text-primary font-light">CGPA: 8.81/10.0 • Aug 2022 - May 2026</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
