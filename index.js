const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'db.json');

// Middleware to parse JSON
app.use(express.json());

// Helper function to read tasks from file
function readTasksFromFile() {
  try {
    if (!fs.existsSync(DB_FILE)) {
      // Initialize with empty array if file doesn't exist
      fs.writeFileSync(DB_FILE, '[]', 'utf8');
      return [];
    }

    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading tasks from file:', error);
    return [];
  }
}

// Helper function to write tasks to file
function writeTasksToFile(tasks) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(tasks, null, 2), 'utf8');
    return true;
  } catch (error) {
    console.error('Error writing tasks to file:', error);
    return false;
  }
}

// GET /tasks - Return all tasks
app.get('/tasks', (req, res) => {
  try {
    const tasks = readTasksFromFile();
    res.json(tasks);
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// POST /tasks - Add new task with auto-increment ID
app.post('/tasks', (req, res) => {
  try {
    const { title, status = 'pending' } = req.body;

    // Validate input
    if (!title || typeof title !== 'string' || title.trim() === '') {
      return res.status(400).json({ error: 'Title is required and must be a non-empty string' });
    }

    const tasks = readTasksFromFile();

    // Generate new ID (auto-increment)
    const maxId = tasks.length > 0 ? Math.max(...tasks.map(task => task.id)) : 0;
    const newId = maxId + 1;

    // Create new task
    const newTask = {
      id: newId,
      title: title.trim(),
      status: status
    };

    // Add to tasks array
    tasks.push(newTask);

    // Write to file
    const success = writeTasksToFile(tasks);

    if (success) {
      res.status(201).json(newTask);
    } else {
      res.status(500).json({ error: 'Failed to save task' });
    }
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// DELETE /tasks/:id - Remove task by ID
app.delete('/tasks/:id', (req, res) => {
  try {
    const taskId = parseInt(req.params.id);

    if (isNaN(taskId)) {
      return res.status(400).json({ error: 'Invalid task ID' });
    }

    const tasks = readTasksFromFile();

    // Find task index
    const taskIndex = tasks.findIndex(task => task.id === taskId);

    if (taskIndex === -1) {
      return res.status(404).json({ error: 'Task not found' });
    }

    // Remove task from array
    const deletedTask = tasks.splice(taskIndex, 1)[0];

    // Write updated tasks to file
    const success = writeTasksToFile(tasks);

    if (success) {
      res.json({ message: 'Task deleted successfully', deletedTask });
    } else {
      res.status(500).json({ error: 'Failed to delete task' });
    }
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Error handling middleware for invalid routes
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Global error handler
app.use((err, req, res, next) => {
  console.error('Global error:', err);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Task API server running on http://localhost:${PORT}`);
  console.log('Available endpoints:');
  console.log('GET /tasks - Get all tasks');
  console.log('POST /tasks - Create new task');
  console.log('DELETE /tasks/:id - Delete task by ID');
});