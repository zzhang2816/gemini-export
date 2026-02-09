import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(
  request: Request,
  { params }: { params: { filename: string } }
) {
  try {
    const filename = params.filename;
    const filePath = path.join(process.cwd(), 'docs', filename);
    
    if (!fs.existsSync(filePath)) {
      return NextResponse.json({ error: 'File not found' }, { status: 404 });
    }
    
    const content = fs.readFileSync(filePath, 'utf-8');
    const messages = JSON.parse(content);
    
    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error reading chat:', error);
    return NextResponse.json({ error: 'Failed to read chat' }, { status: 500 });
  }
}

