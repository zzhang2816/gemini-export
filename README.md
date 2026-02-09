# Gemini Chat History Viewer

A modern web interface for viewing your Gemini chat history, built with React and Vite.

## Features

- 📋 **Sidebar Navigation** - Browse all your chat sessions
- 💬 **Rich Message Rendering** - View conversations with full markdown support
- 📊 **Math Formulas** - LaTeX math rendering (inline and block)
- 💻 **Code Highlighting** - Syntax-highlighted code blocks with copy button
- 📝 **Tables** - Formatted tables with borders
- 🎨 **Dark Theme** - Clean, minimalistic Gemini-like UI

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
├── docs/              # Your chat JSON files go here
├── src/
│   ├── components/    # React components
│   ├── App.tsx        # Main app component
│   └── index.css      # Global styles
├── server.js          # Express API server
└── package.json       # Dependencies and scripts
```

## Chat File Format

Place your chat JSON files in the `/docs` folder. Each file should follow this format:

```json
[
  {"role": "user", "content": "Your message here"},
  {"role": "assistant", "content": "Assistant response here"}
]
```

## Scripts

- `npm run dev` - Start both frontend and API server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **react-markdown** - Markdown rendering
- **KaTeX** - Math formula rendering
- **Express** - API server

