# Full-Stack Notes Application (MERN Stack)

This is a complete full-stack web application built for a developer assignment. It features a secure backend API built with Node.js and Express, and a dynamic frontend user interface built with React. The application allows users to register, log in, and perform full CRUD (Create, Read, Update, Delete) operations on their personal notes.

## Key Features
-   **User Authentication**: Secure user registration and login system.
-   **JWT Authentication**: Protected API routes using JSON Web Tokens.
-   **Password Hashing**: User passwords are securely hashed with `bcryptjs` before being stored.
-   **Full CRUD Functionality**: Users can create, read, update, and delete their own notes.
-   **RESTful API**: A well-structured backend API built with Express.js and Mongoose.
-   **Component-Based Frontend**: A modern UI built with React and styled with Tailwind CSS.

---
## Tech Stack
**Backend**:
-   Node.js
-   Express.js
-   MongoDB (with Mongoose)
-   JSON Web Token (JWT)
-   bcryptjs

**Frontend**:
-   React.js
-   React Router
-   Tailwind CSS

---
## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites
* Node.js installed on your machine
* A MongoDB Atlas connection string

### Backend Setup
1.  Navigate into the `backend` directory:
    ```sh
    cd backend
    ```
2.  Install the required packages:
    ```sh
    npm install
    ```
3.  Create a `.env` file by copying the example template:
    ```sh
    cp .env.example .env
    ```
4.  Open the new `.env` file and add your own values for `MONGO_URI` and `JWT_SECRET`.
5.  Start the server:
    ```sh
    npm run dev
    ```
The backend server will start on `http://localhost:5001`.

### Frontend Setup
1.  Open a new terminal and navigate into the `my-assignment-frontend` directory:
    ```sh
    cd my-assignment-frontend
    ```
2.  Install the required packages:
    ```sh
    npm install
    ```
3.  Start the React development server:
    ```sh
    npm start
    ```
The frontend will open and run on `http://localhost:3000`.