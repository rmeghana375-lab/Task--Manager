# 📝 Task Manager — Full Stack Web App

A clean, fully functional **Task Manager** application built from scratch 
using a modern full-stack setup. Manage your daily tasks with a responsive 
frontend and a robust REST API backend connected to MongoDB.

---

## 🛠 Tech Stack

| Layer      | Technology        |
|------------|-------------------|
| Frontend   | HTML, CSS, JavaScript |
| Backend    | Python, Flask     |
| Database   | MongoDB (PyMongo) |
| API Style  | REST (JSON)       |

---

## ✨ Features

- ✅ Create new tasks with title, description, and status
- 📋 View all tasks in a clean card layout
- ✏️ Edit and update any task instantly
- 🗑️ Delete tasks with one click
- 🔍 Filter tasks by status — Pending, In Progress, Done
- 💾 All data persisted in MongoDB
- 🌐 REST API testable via Postman
  
## 📁 Folder Structure
- task-manager/
├── Backend/
│   ├── app.py           # Flask app entry point
│   ├── config.py        # MongoDB connection config
│   ├── models.py        # Data serializer
│   ├── routes.py        # All API endpoints
│   └── requirements.txt
├── Frontend/
│   ├── index.html       # UI structure
│   ├── style.css        # Styling
│   └── script.js        # API calls & DOM logic
├── .gitignore
└── README.md

---

## 🚀 How to Run Locally

### 1. Clone the repo
```bash
git clone https://github.com/YOUR_USERNAME/task-manager.git
cd task-manager
```

### 2. Install backend dependencies
```bash
cd Backend
pip install -r requirements.txt
```

### 3. Start MongoDB
```bash
mongod
```

### 4. Start Flask server
```bash
python app.py
```

### 5. Open the frontend
Open `Frontend/index.html` in your browser.

---

## 🔌 API Endpoints

| Method   | Endpoint              | Description        |
|----------|-----------------------|--------------------|
| `GET`    | `/api/tasks/`         | Get all tasks      |
| `GET`    | `/api/tasks/<id>`     | Get single task    |
| `POST`   | `/api/tasks/`         | Create a new task  |
| `PUT`    | `/api/tasks/<id>`     | Update a task      |
| `DELETE` | `/api/tasks/<id>`     | Delete a task      |

---

## 📬 Sample API Request (POST)

```json
{
  "title": "Build portfolio website",
  "description": "Use HTML, CSS and JS",
  "status": "in-progress"
}
```

---


