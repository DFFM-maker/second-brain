import express from 'express';
const app = express();
app.use(express.json());
app.get('/api/me', (req, res) => res.json({ displayName: 'Test User', photo: '' }));
app.get('/api/documents', (req, res) => res.json([]));
app.get('/api/chats', (req, res) => res.json([]));
app.get('/api/models', (req, res) => res.json(['llama3:8b', 'gpt-4o']));
app.post('/api/chat', (req, res) => res.json({ answer: 'Hello! I am your brain.', sources: [] }));
app.listen(3001, () => console.log('Mock server running on port 3000'));
