import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const docsPath = path.join(process.cwd(), 'docs');
    const files = fs.readdirSync(docsPath);
    const jsonFiles = files.filter(file => file.endsWith('.json'));
    
    const chats = jsonFiles.map(file => {
      const filePath = path.join(docsPath, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const messages = JSON.parse(content);
      
      // Get title from first user message or filename
      let title = file.replace('.json', '');
      if (messages.length > 0 && messages[0].role === 'user') {
        const firstMessage = messages[0].content.substring(0, 20);
        title = firstMessage || title;
      }
      
      return {
        filename: file,
        title: title,
        messageCount: messages.length,
      };
    });
    
    return NextResponse.json(chats);
  } catch (error) {
    console.error('Error reading chats:', error);
    return NextResponse.json({ error: 'Failed to read chats' }, { status: 500 });
  }
}

