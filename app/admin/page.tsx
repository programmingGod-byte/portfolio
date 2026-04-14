'use client'

import { useState, useEffect } from 'react'
import { Mail, Lock, LogOut, Trash2, Loader } from 'lucide-react'

interface Message {
  name: string
  email: string
  message: string
  timestamp: string
}

export default function AdminDashboard() {
  const [password, setPassword] = useState('')
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [token, setToken] = useState<string | null>(null)

  useEffect(() => {
    // Check if token exists in localStorage
    const storedToken = localStorage.getItem('adminToken')
    if (storedToken) {
      setToken(storedToken)
      setIsAuthenticated(true)
      fetchMessages(storedToken)
    }
  }, [])

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      })

      const data = await response.json()

      if (response.ok) {
        setToken(data.token)
        setIsAuthenticated(true)
        localStorage.setItem('adminToken', data.token)
        setPassword('')
        await fetchMessages(data.token)
      } else {
        setError('Invalid password')
      }
    } catch (err) {
      setError('Authentication failed')
    } finally {
      setLoading(false)
    }
  }

  const fetchMessages = async (authToken: string) => {
    try {
      const response = await fetch('/api/admin/messages', {
        headers: {
          Authorization: `Bearer ${authToken}`,
        },
      })

      if (response.ok) {
        const data = await response.json()
        setMessages(data.messages)
      }
    } catch (err) {
      console.error('Error fetching messages:', err)
    }
  }

  const handleDelete = async (index: number) => {
    if (!token) return

    try {
      const response = await fetch('/api/admin/messages', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ id: index }),
      })

      if (response.ok) {
        setMessages(messages.filter((_, i) => i !== index))
      }
    } catch (err) {
      console.error('Error deleting message:', err)
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setToken(null)
    setMessages([])
    localStorage.removeItem('adminToken')
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="w-full max-w-md">
          <div className="bg-card rounded-lg shadow-lg p-8 border border-border">
            <div className="flex items-center justify-center mb-8">
              <div className="p-3 bg-primary/10 rounded-lg text-primary">
                <Lock size={32} />
              </div>
            </div>

            <h1 className="text-2xl font-bold text-foreground mb-2 text-center">Admin Dashboard</h1>
            <p className="text-foreground/60 text-center mb-8">Enter password to access messages</p>

            {error && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full px-4 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-accent transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader size={18} className="animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    <Lock size={18} />
                    Login
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-card border-b border-border sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
            <p className="text-sm text-foreground/60">Manage contact messages</p>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {messages.length === 0 ? (
          <div className="text-center py-12">
            <Mail size={48} className="mx-auto text-foreground/30 mb-4" />
            <h2 className="text-xl font-semibold text-foreground mb-2">No Messages Yet</h2>
            <p className="text-foreground/60">Contact messages will appear here</p>
          </div>
        ) : (
          <div className="grid gap-4">
            <div className="text-sm text-foreground/60 mb-4">
              Total Messages: <span className="font-semibold text-foreground">{messages.length}</span>
            </div>

            {messages.map((msg, index) => (
              <div key={index} className="bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground">{msg.name}</h3>
                    <p className="text-sm text-foreground/60">{msg.email}</p>
                  </div>
                  <button
                    onClick={() => handleDelete(index)}
                    className="p-2 hover:bg-red-50 text-foreground/60 hover:text-red-600 rounded-lg transition-colors"
                    title="Delete message"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>

                <p className="text-foreground mb-4 leading-relaxed">{msg.message}</p>

                <div className="text-xs text-foreground/40">
                  {new Date(msg.timestamp).toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
