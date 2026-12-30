# InkSpace – Blog Web Application

InkSpace is a simple and responsive blog web application where users can create, read, edit, and delete blog posts. It provides a clean and minimal interface with a dark-themed design.

## Live Demo

[Visit InkSpace](https://inkspace-blog-qkf3.onrender.com)

## Features

- **Create Posts:** Write and publish new blog posts.
- **View Posts:** Browse all published posts on the homepage.
- **Read Individual Posts:** Open and read a complete blog post.
- **Edit Posts:** Update the title and content of existing posts.
- **Delete Posts:** Remove posts that are no longer needed.
- **Responsive Design:** Works across desktop, tablet, and mobile devices.
- **Dark Theme:** Minimal interface with a black and charcoal colour palette.

## Technologies Used

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend web framework.
- **EJS** – Embedded JavaScript templating engine.
- **HTML5** – Page structure.
- **CSS3** – Styling and responsive layouts.
- **Git & GitHub** – Version control and source code management.
- **Render** – Application deployment and hosting.

## Project Structure

```text
inkspace/
│
├── public/
│   └── css/
│       └── style.css
│
├── views/
│   ├── index.ejs
│   ├── create.ejs
│   ├── edit.ejs
│   └── post.ejs
│
├── index.js
├── package.json
├── package-lock.json
└── .gitignore
```

## Getting Started

Follow these steps to run InkSpace locally.

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd inkspace
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the application

```bash
npm start
```

### 5. Open in your browser

Visit:

```text
http://localhost:3000
```

## Application Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Display all blog posts |
| GET | `/create` | Display the create post page |
| POST | `/create` | Create a new post |
| GET | `/post/:id` | View an individual post |
| GET | `/edit/:id` | Display the edit post page |
| POST | `/edit/:id` | Update an existing post |
| POST | `/delete/:id` | Delete a post |

## Data Storage

Currently, InkSpace uses an in-memory JavaScript array to store blog posts.

This means posts are temporary and are reset whenever the server restarts. No external database is required.

## Deployment

The application is deployed using **Render** and connected to GitHub for automatic deployments.

---
