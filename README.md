Your `README.md` markdown file is ready.

Here is the complete content of the file that has been generated for your project:

```markdown
# Task Management REST API

A lightweight, fully functional RESTful API built with Node.js and Express. This project demonstrates core backend concepts including routing, middleware processing, input validation, and full CRUD (Create, Read, Update, Delete) capabilities using an in-memory data store.

## Features
- **Full CRUD Functionality**: Create, read, update, and delete tasks dynamically.
- **In-Memory Storage**: State is managed efficiently via runtime arrays (resets on server restart).
- **Global Error Handling & Status Precision**: Returns explicit HTTP status codes (e.g., `201 Created`, `400 Bad Request`, `404 Not Found`).
- **Structured Routing**: Scalable modular design using Express Router.

---

## Getting Started

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your machine (v14 or higher recommended).

### Installation
1. Clone or download this project directory to your local environment.
2. Open your terminal, navigate into the root folder of the project, and install the required dependencies:
   ```bash
   npm install express