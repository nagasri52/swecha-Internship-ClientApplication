// client-backend/server.js
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(cors());

const upload = multer({ dest: 'uploads/' });

app.post('/api/login', (req, res) => {
  // very small mock auth: return token
  const token = "mock-token-123"; // replace with real JWT in production
  res.json({ token });
});

app.get('/api/tasks', (req, res) => {
  const auth = req.headers.authorization || '';
  if (!auth.includes('mock-token')) {
    return res.status(401).json({ error: "unauthorized" });
  }
  // sample tasks
  const tasks = [
    { id: 1, title: "Finish Client UI", status: "done" },
    { id: 2, title: "Integrate backend", status: "in progress" },
    { id: 3, title: "Prepare presentation", status: "todo" }
  ];
  res.json({ tasks });
});

app.post('/api/upload-project', upload.single('project'), (req, res) => {
  const auth = req.headers.authorization || '';
  if (!auth.includes('mock-token')) {
    return res.status(401).json({ error: "unauthorized" });
  }
  if (!req.file) return res.status(400).json({error:"no file"});
  // move/manage file as needed; here we'll confirm receipt
  res.json({ message: `Received ${req.file.originalname} (stored as ${req.file.filename})` });
});

const port = process.env.PORT || 5000;
app.listen(port, ()=>console.log('Server listening on', port));
