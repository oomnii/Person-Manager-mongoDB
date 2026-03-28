# Person Manager &mdash; Node.js + MongoDB CRUD App

A full-featured CRUD web application built with **Node.js**, **Express 5**, **MongoDB**, **Mongoose**, and **EJS** template engine.

## Features

- 📋 List all people with a responsive table
- ➕ Create a new person record
- ✏️ Edit an existing person
- 🗑️ Delete a person (with confirmation page)
- ✅ Server-side validation with user-friendly error messages
- 📱 Fully responsive design

## Tech Stack

| Layer      | Technology               |
| ---------- | ------------------------ |
| Runtime    | Node.js                  |
| Framework  | Express 5.x              |
| Database   | MongoDB + Mongoose 9.x   |
| Templating | EJS 5.x                  |
| Styling    | Vanilla CSS (Inter font) |

## Person Fields

| Field         | Type   | Validation                         |
| ------------- | ------ | ---------------------------------- |
| Name          | String | Required, max 100 chars            |
| Age           | Number | Required, 0–150                    |
| Gender        | String | Required, one of Male/Female/Other |
| Mobile Number | String | Required, exactly 10 digits        |

## Project Structure

```
person-manager-mongoDB/
├── models/
│   └── Person.js          # Mongoose schema & model
├── public/
│   └── css/
│       └── style.css      # Application styles
├── routes/
│   └── personRoutes.js    # Express router (CRUD handlers)
├── views/
│   ├── partials/
│   │   ├── error.ejs      # Shared error page
│   │   ├── footer.ejs     # Shared footer
│   │   └── header.ejs     # Shared header/nav
│   └── persons/
│       ├── delete.ejs     # Delete confirmation page
│       ├── edit.ejs       # Edit form page
│       ├── list.ejs       # All people list page
│       └── new.ejs        # Create person form page
├── .env.example           # Environment variable template
├── .gitignore
├── docker-compose.yml     # MongoDB via Docker
├── LICENSE
├── package.json
├── README.md
└── server.js              # App entry point
```

## Screenshots

### Dashboard

![Dashboard](Images/1.png)

### Create Person

![Create Person](Images/2.png)

### Edit Person

![Edit Person](Images/3.png)

### Database

![Database](Images/4.png)

## Getting Started

### Prerequisites

- [Node.js 18+](https://nodejs.org/)
- MongoDB (local install **or** Docker)

---

### Option 1 — Local MongoDB

1. [Install MongoDB Community](https://www.mongodb.com/try/download/community) and start the service.
2. Clone the repo and navigate into it:
   ```bash
   git clone https://github.com/omseth/person-manager-mongoDB.git
   cd person-manager-mongoDB
   ```
3. Copy the environment file:
   ```bash
   cp .env.example .env
   ```
4. Install dependencies and start:
   ```bash
   npm install
   npm start
   ```
5. Open in your browser: [http://localhost:3000](http://localhost:3000)

---

### Option 2 — Docker (MongoDB only)

1. Start MongoDB via Docker Compose:
   ```bash
   docker compose up -d
   ```
2. Copy the environment file:
   ```bash
   cp .env.example .env
   ```
3. Install dependencies and start:
   ```bash
   npm install
   npm start
   ```
4. Open in your browser: [http://localhost:3000](http://localhost:3000)

---

### Development Mode (hot-reload)

```bash
npm run dev
```

Uses **nodemon** — automatically restarts the server on file changes.

---

## Environment Variables

Copy `.env.example` to `.env` and adjust as needed:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/person_manager
```

## Routes

### Pages

| Method | Route                | Description              |
| ------ | -------------------- | ------------------------ |
| GET    | `/`                  | Redirects to `/person`   |
| GET    | `/person`            | List all people          |
| GET    | `/person/new`        | New person form          |
| GET    | `/person/:id/edit`   | Edit person form         |
| GET    | `/person/:id/delete` | Delete confirmation page |

### CRUD Actions

| Method | Route         | Description   |
| ------ | ------------- | ------------- |
| POST   | `/person`     | Create person |
| PUT    | `/person/:id` | Update person |
| DELETE | `/person/:id` | Delete person |

> PUT and DELETE are sent via HTML forms using the `method-override` middleware (`?_method=PUT` / `?_method=DELETE`).

## Notes

- Mobile number validation expects exactly **10 digits** (numeric only).
- Age validation allows values from **0 to 150**.
- The server exits with a non-zero code if MongoDB is unreachable on startup.

## License

[MIT](./LICENSE) &copy; 2026 Om Seth
