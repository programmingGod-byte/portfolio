import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

interface ContactMessage {
  name: string
  email: string
  message: string
  timestamp: string
}

export async function POST(request: NextRequest) {
  try {
    const body: ContactMessage = await request.json()

    // Validate input
    if (!body.name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create messages directory if it doesn't exist
    const messagesDir = path.join(process.cwd(), 'public', 'messages')
    
    try {
      await fs.mkdir(messagesDir, { recursive: true })
    } catch (err) {
      console.error('Error creating directory:', err)
    }

    // Read existing messages
    const messagesFile = path.join(messagesDir, 'contacts.json')
    let messages: ContactMessage[] = []

    try {
      const fileContent = await fs.readFile(messagesFile, 'utf-8')
      messages = JSON.parse(fileContent)
    } catch (err) {
      // File doesn't exist yet, start with empty array
      messages = []
    }

    // Add new message
    messages.push(body)

    // Write back to file
    await fs.writeFile(messagesFile, JSON.stringify(messages, null, 2))

    return NextResponse.json(
      { success: true, message: 'Contact message saved' },
      { status: 200 }
    )
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
