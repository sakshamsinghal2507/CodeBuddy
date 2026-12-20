# CodeBuddy – AI Coding Assistant

CodeBuddy is an AI-powered coding assistant designed to help beginner programmers understand code, identify programming errors, and generate simple code in different programming languages.

## Live Demo

**Frontend:** https://codebuddy-frontend-s6lk.onrender.com

**Backend:** https://codebuddy-backend-3dpq.onrender.com

## Screenshots

### CodeBuddy Homepage
![CodeBuddy Homepage](screenshots/homepage.png)

### AI Generated Output
![CodeBuddy AI Output](screenshots/ai-output.png)

## Features

- **Explain My Code:** Explains submitted code in simple, beginner-friendly language.
- **Find Errors:** Identifies programming errors and suggests corrections.
- **Generate Code:** Generates code based on the user's instructions.
- **Multiple Programming Languages:** Supports language selection.
- **Copy Result:** Allows users to copy AI-generated responses.
- **Clear:** Clears the input and previous results.
- **Responsive Design:** Works on desktop and mobile devices.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Vite

### Backend
- Node.js
- Express.js
- Google Gemini API

## How It Works

1. The user selects a programming language.
2. The user enters code or a programming instruction.
3. The frontend sends the request to the backend.
4. The backend communicates with the Gemini AI API.
5. The AI-generated response is sent back to the frontend.
6. CodeBuddy displays the result to the user.

## Project Structure

```text
CodeBuddy/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env
├── public/
│   └── codebuddy.svg
├── src/
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/sakshamsinghal2507/CodeBuddy.git
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the backend folder:

```env
GEMINI_API_KEY=your_api_key_here
```

Never share or upload your actual API key.

### 5. Start the backend

```bash
node server.js
```

### 6. Start the frontend

Open another terminal in the main CodeBuddy folder:

```bash
npm run dev
```

## Future Scope

- Support for additional programming languages.
- Improved error explanations.
- More advanced code analysis.
- Additional learning features for beginners.

## Author

**Saksham Singhal**

B.Tech – Information Technology

- GitHub: https://github.com/sakshamsinghal2507
- LinkedIn: https://www.linkedin.com/in/saksham-singhal-6289921b7/