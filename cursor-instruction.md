# Project Goal: Gemini-like Web Interface for Chat History

## 1. Context
I have a folder named `/docs` containing multiple `.json` files. Each file represents a single chat session, following this schema:
`[{"role": "user", "content": "..."}, {"role": "assistant", "content": "..."}]`

## 2. Tech Stack Requirements
Please use the following stack to build a modern, responsive web application:
- **Framework**: Next.js (App Router) or Vite + React.
- **Styling**: Tailwind CSS.
- **Icons**: Lucide React.
- **Markdown Rendering**: `react-markdown`.
- **Math/Formulas**: `remark-math` and `rehype-katex` (for LaTeX/Overleaf support).
- **Code Highlighting**: `react-syntax-highlighter`.
- **Table Support**: `remark-gfm`.

## 3. UI/UX Requirements
The interface should mimic the Gemini web UI:
### Sidebar (Left)
- List all `.json` files found in the `/docs` directory.
- Display the filename (or the first 20 characters of the first user message) as the chat title.
- Highlight the "active" chat when selected.
- Scrollable if the list is long.

### Main Chat Window (Right)
- Display a placeholder (e.g., "Select a chat to begin") when no file is selected.
- Once a chat is selected, map through the JSON array and render messages:
    - **User Messages**: Light gray background or distinct styling, aligned properly.
    - **Assistant Messages**: Clean background with the icon/avatar.
- **Rich Text Rendering**: 
    - Full Markdown support (Bold, List, Quote).
    - Render Tables with borders and padding.
    - Render Math formulas (inline and block) using KaTeX.
    - Code blocks must have syntax highlighting and a "Copy" button.

## 4. Implementation Steps
1. **File Loading**: Create an API route or a helper function to read all `.json` files from the `/docs` folder.
2. **State Management**: Use React `useState` to track the `selectedChat` and its content.
3. **Component Breakdown**:
    - `Sidebar.tsx`: Handles file listing and selection.
    - `ChatMessage.tsx`: A component to render individual messages with Markdown support.
    - `MarkdownRenderer.tsx`: A wrapper around `react-markdown` with all necessary plugins (GFM, Math, etc.).
4. **Styling**: Ensure the layout is a full-height flexbox (`h-screen`) with no body scroll.

## 5. Specific Instructions for Cursor
- Please initialize the project structure first.
- If specific libraries (like `rehype-katex`) are missing, let me know or provide the command to install them.
- Ensure the UI is clean, minimalistic, and "AI-native" in feel.

## 6. Instruction for Exporting Chat History from Gemini

Use the following instruction when asking Gemini to export chat conversations. Copy the entire code block below:

```
请回顾我们本次对话的所有内容，并将其整理成一个 JSON 数组。

要求如下：

每个数组元素代表一轮发言，包含以下字段：

"role": 发言者（用户设为 "user"，Gemini 设为 "assistant"）。

"content": 该发言的具体文字内容。

格式规范：请确保 JSON 语法严谨，对内容中的换行符、引号等特殊字符进行标准转义。

完整性：请从我们对话的第一条开始，按时间顺序依次排列。

输出方式：请将生成的 JSON 代码放在一个 Markdown 代码块中，方便我一键复制。
```
