'use client'

import { useRef, useEffect, useState } from 'react'
import { X, Minimize2, Maximize2 } from 'lucide-react'

interface TerminalLine {
  type: 'command' | 'output' | 'error'
  content: string
}

const commands: Record<string, string> = {
  whoami: 'Shivam Kumar - Full-Stack Software Engineer',
  'show projects': `
    1. NanoVaultDB - 21.52ns HFT Database (10M ops/sec)
    2. Verigeek - Verilog Learning Platform
    3. GeeksCode - AI-powered Competitive Programming Editor
    4. Redis-like Cache Server with Async I/O`,
  'show skills': `
    Languages: C++, Python, JavaScript, TypeScript, Rust, SQL, Java
    Databases: PostgreSQL, Redis, MongoDB, DynamoDB
    Cloud: AWS, Google Cloud Platform, Docker, Kubernetes
    Technologies: React, Next.js, Node.js, FastAPI, GSAP`,
  'show experience': `
    ClimMaTech Internship (Summer 2024)
    - Full-Stack Engineer
    - Built e-commerce platform handling 100k+ users
    - Optimized database queries reducing latency by 45%
    - Implemented Redis caching for 10x throughput`,
  'show education': `
    Indian Institute of Technology (IIT) Mandi
    Bachelor of Technology in Electronics and Communication
    CGPA: 8.2/10`,
  help: `
    Available commands:
    - whoami: Show your identity
    - show projects: Display featured projects
    - show skills: List technical skills
    - show experience: Show work experience
    - show education: Display education
    - clear: Clear terminal
    - help: Show this help message`,
  clear: 'clear',
}

export default function Terminal() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      type: 'output',
      content: 'Welcome to Shivam Kumar Terminal',
    },
    {
      type: 'output',
      content: 'Type "help" to see available commands',
    },
  ])
  const [input, setInput] = useState('')
  const [isMinimized, setIsMinimized] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Show terminal after a delay
    const timer = setTimeout(() => setIsVisible(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [lines])

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase()

    if (trimmedCmd === '') {
      return
    }

    // Add command to output
    setLines((prev) => [
      ...prev,
      { type: 'command', content: `$ ${cmd}` },
    ])

    // Process command
    if (trimmedCmd === 'clear') {
      setLines([])
    } else if (trimmedCmd in commands) {
      const response = commands[trimmedCmd]
      setLines((prev) => [
        ...prev,
        { type: 'output', content: response },
      ])
    } else {
      setLines((prev) => [
        ...prev,
        {
          type: 'error',
          content: `Command not found: ${cmd}. Type "help" for available commands.`,
        },
      ])
    }

    setInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      executeCommand(input)
    }
  }

  if (!isVisible) {
    return null
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-40 transition-all duration-300 ${
        isMinimized ? 'w-64' : 'w-full md:w-96'
      }`}
      style={{ maxWidth: isMinimized ? '256px' : '400px' }}
    >
      <div className="bg-background/95 backdrop-blur-lg border border-primary/20 rounded-lg shadow-2xl overflow-hidden">
        {/* Terminal Header */}
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 px-4 py-2 flex items-center justify-between border-b border-primary/10">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-green-500"></div>
            <span className="text-xs font-mono text-primary font-semibold">
              terminal@portfolio
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsMinimized(!isMinimized)}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
              title="Minimize"
            >
              {isMinimized ? (
                <Maximize2 className="w-4 h-4" />
              ) : (
                <Minimize2 className="w-4 h-4" />
              )}
            </button>
            <button
              onClick={() => setIsVisible(false)}
              className="text-muted-foreground hover:text-foreground transition-colors p-1"
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Terminal Content */}
        {!isMinimized && (
          <div className="flex flex-col h-64 md:h-80">
            {/* Output Area */}
            <div
              ref={scrollRef}
              className="flex-1 overflow-y-auto p-4 space-y-2 font-mono text-sm bg-white"
            >
              {lines.map((line, index) => (
                <div key={index} className="text-gray-800">
                  {line.type === 'command' && (
                    <div className="text-primary font-semibold">$ {line.content}</div>
                  )}
                  {line.type === 'output' && (
                    <div className="text-gray-700 whitespace-pre-wrap break-words">
                      {line.content}
                    </div>
                  )}
                  {line.type === 'error' && (
                    <div className="text-red-600">{line.content}</div>
                  )}
                </div>
              ))}
            </div>

            {/* Input Area */}
            <div className="border-t border-gray-300 px-4 py-2 flex items-center gap-2 bg-gray-50">
              <span className="text-primary font-semibold">$</span>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter command..."
                className="flex-1 bg-transparent text-gray-800 font-mono text-sm outline-none placeholder-gray-400"
                autoFocus
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
