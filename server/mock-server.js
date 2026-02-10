import express from 'express';
const app = express();
app.use(express.json());
app.get('/api/me', (req, res) => res.json({ displayName: 'Test User', photo: '' }));
app.get('/api/documents', (req, res) => res.json([]));
app.get('/api/chats', (req, res) => res.json([]));
app.get('/api/models', (req, res) => res.json(['llama3:8b-instruct', 'gpt-4o']));
app.post('/api/chat', (req, res) => {
  res.json({ 
    answer: "I've completed a full audit of your directories. Here is the summary:\n\n* **Encapsulation**: Frontend logic is localized.\n\n```json\n{\n  \"name\": \"defra-monorepo\",\n  \"private\": true\n}\n```", 
    sources: ['monorepo-migration.md'] 
  });
});
app.listen(3001, () => console.log('Mock server running on port 3001'));
