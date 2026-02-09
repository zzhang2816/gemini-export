const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Get all chats
app.get('/api/chats', (req, res) => {
  try {
    const docsPath = path.join(__dirname, 'docs');
    const files = fs.readdirSync(docsPath);
    const jsonFiles = files.filter(file => file.endsWith('.json'));
    
    const chats = jsonFiles.map(file => {
      const filePath = path.join(docsPath, file);
      const content = fs.readFileSync(filePath, 'utf-8');
      const messages = JSON.parse(content);
      
      // Use filename as title (remove .json extension)
      const title = file.replace('.json', '');
      
      return {
        filename: file,
        title: title,
        messageCount: messages.length,
      };
    });
    
    res.json(chats);
  } catch (error) {
    console.error('Error reading chats:', error);
    res.status(500).json({ error: 'Failed to read chats' });
  }
});

// Get a specific chat
app.get('/api/chats/:filename', (req, res) => {
  try {
    const filename = req.params.filename;
    const filePath = path.join(__dirname, 'docs', filename);
    
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' });
    }
    
    const content = fs.readFileSync(filePath, 'utf-8');
    const messages = JSON.parse(content);
    
    res.json(messages);
  } catch (error) {
    console.error('Error reading chat:', error);
    res.status(500).json({ error: 'Failed to read chat' });
  }
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});

