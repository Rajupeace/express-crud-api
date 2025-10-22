# Task API - Express.js CRUD Application

A simple REST API built with Node.js and Express.js for managing tasks using a local JSON file as database.

## 🚀 Features

- ✅ **GET /tasks** - Retrieve all tasks
- ✅ **POST /tasks** - Create new task with auto-increment ID
- ✅ **DELETE /tasks/:id** - Delete task by ID
- ✅ File-based storage (no external database required)
- ✅ Comprehensive error handling
- ✅ Input validation

## 🛠️ Technology Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **File System (fs)** - For data persistence
- **JSON** - Data format

## 📋 API Endpoints

### GET /tasks
Retrieve all tasks from the database.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Buy groceries",
    "status": "pending"
  },
  {
    "id": 2,
    "title": "Walk the dog",
    "status": "done"
  }
]
```

### POST /tasks
Create a new task.

**Request Body:**
```json
{
  "title": "Your task description",
  "status": "pending"
}
```

**Response:**
```json
{
  "id": 3,
  "title": "Your task description",
  "status": "pending"
}
```

### DELETE /tasks/:id
Delete a task by its ID.

**Response:**
```json
{
  "message": "Task deleted successfully",
  "deletedTask": {
    "id": 1,
    "title": "Buy groceries",
    "status": "pending"
  }
}
```

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <your-repository-url>
cd Node
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Start the Server
```bash
npm start
```

### 4. Test the API
```bash
# Get all tasks
curl http://localhost:3000/tasks

# Create a new task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Learn Express.js","status":"in_progress"}'

# Delete a task
curl -X DELETE http://localhost:3000/tasks/1
```

## 📁 Project Structure

```
Node/
├── index.js          # Main Express server
├── db.json           # JSON database file
├── package.json      # Project dependencies
└── README.md         # Project documentation
```

## 🔧 Configuration

The server runs on **port 3000** by default. You can modify this in `index.js`:

```javascript
const PORT = 3000; // Change this to your desired port
```

## 📊 Data Storage

All data is stored in `db.json` file in the project root. The API automatically:
- Creates the file if it doesn't exist
- Handles file read/write operations
- Maintains data integrity

## 🛡️ Error Handling

The API includes comprehensive error handling for:
- Missing or invalid request data
- Non-existent tasks
- File system errors
- Invalid JSON format

## 📝 Usage Examples

### Using curl:
```bash
# Get all tasks
curl http://localhost:3000/tasks

# Create task
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Complete homework","status":"pending"}'

# Delete task
curl -X DELETE http://localhost:3000/tasks/1
```

### Using Postman:
1. Set method to GET/POST/DELETE
2. Enter URL: `http://localhost:3000/tasks`
3. For POST: Set Body to JSON and add your data

## 🚨 Troubleshooting

**Port already in use:**
```bash
# Kill existing processes
taskkill /f /im node.exe

# Start server again
npm start
```

**Dependencies not installed:**
```bash
npm install
```

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Server URL:** http://localhost:3000
**API Documentation:** All endpoints listed above
