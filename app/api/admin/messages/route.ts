import { NextRequest, NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

const ADMIN_PASSWORD = 'shivam@123'

export async function GET(request: NextRequest) {
  try {
    // Verify admin token
    const authHeader = request.headers.get('Authorization')
    const token = authHeader?.replace('Bearer ', '')

    if (!token || Buffer.from(token, 'base64').toString() !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    // Read messages
    const messagesFile = path.join(process.cwd(), 'public', 'messages', 'contacts.json')
    
    try {
      const fileContent = await fs.readFile(messagesFile, 'utf-8')
      const messages = JSON.parse(fileContent)
      return NextResponse.json({ messages }, { status: 200 })
    } catch (err) {
      // No messages file yet
      return NextResponse.json({ messages: [] }, { status: 200 })
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest) {
  try {
    // Verify admin token
    const authHeader = request.headers.get('Authorization')
    const token = authHeader?.replace('Bearer ', '')

    if (!token || Buffer.from(token, 'base64').toString() !== ADMIN_PASSWORD) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const { id } = await request.json()
    const messagesFile = path.join(process.cwd(), 'public', 'messages', 'contacts.json')

    try {
      const fileContent = await fs.readFile(messagesFile, 'utf-8')
      let messages = JSON.parse(fileContent)
      
      // Remove message by index
      messages = messages.filter((_: any, index: number) => index !== id)
      
      await fs.writeFile(messagesFile, JSON.stringify(messages, null, 2))
      return NextResponse.json({ success: true }, { status: 200 })
    } catch (err) {
      return NextResponse.json(
        { error: 'Error deleting message' },
        { status: 500 }
      )
    }
  } catch (error) {
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
