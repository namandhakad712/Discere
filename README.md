# Discere

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](https://github.com/namandhakad712/Discere/blob/main/LICENSE)
[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-7.0.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)

Discere is an innovative, AI-powered web application designed to transform conversations into interactive learning experiences. Discere dynamically creates educational materials such as quizzes, flashcards, and notes directly from your chat interactions.

<p align="center">
  <img src="public/echo-logo.png" alt="Discere Logo" width="200">
</p>

## How It Works

Here's a flow diagram showing how Discere processes user input and generates learning materials:

```mermaid
graph TD
    A[User Input] --> B{File Upload?}
    B -- Yes --> C[Convert files to base64]
    B -- No --> D[Process text input]
    C --> E[Combine with chat history]
    D --> E
    E --> F[First AI Analysis - Classifier]
    F --> G{Response Type}
    G -- Conversation Only --> H[Second AI - Chat Response]
    H --> I[Return Chat Response]
    G -- Learning Material --> J[Third AI - Function Call]
    J --> K[Generate Learning Material]
    K --> L{Material Type}
    L -- Flashcards --> M[Flashcard Component]
    L -- Quiz --> N[Quiz Component]
    L -- Fill in Blanks --> O[Fill in Blanks Component]
    L -- Notes --> P[Notes Component]
    M --> Q[Display in Right Panel]
    N --> Q
    O --> Q
    P --> Q
    I --> R[Display in Chat Interface]
    Q --> S[Interactive Learning Experience]
    R --> S
```

## Features

- **AI Chat Interface**: Engage in a conversation with a powerful AI to explore topics and ask questions.
- **Dynamic Content Generation**: Instantly generate various types of learning materials based on the chat content:
  - **Multiple-Choice Quizzes**: Test your knowledge with relevant, AI-generated questions.
  - **Flashcards**: Reinforce key concepts with interactive flashcards.
  - **Fill-in-the-Blanks**: Challenge your recall with contextual blank-filling exercises.
  - **Notes**: Summarize and organize important information into concise notes.
- **File Upload Support**: Upload documents to provide context for your learning materials.
- **Responsive Design**: A seamless experience across both desktop and mobile devices, featuring a split-screen layout on larger screens and an intuitive mobile interface.
- **Modern Tech Stack**: Built with React 19, Vite 7, and Tailwind CSS 4 for a fast, reliable, and scalable application.

## Tech Stack

### Frontend
- [React](https://reactjs.org/) 19.1.0
- [Vite](https://vitejs.dev/) 7.0.4
- [Tailwind CSS](https://tailwindcss.com/) 4.1.11
- [React Router DOM](https://reactrouter.com/) 7.7.1

### AI Integration
- [Google Generative AI](https://ai.google/) (Gemini 2.5 Flash)

### UI Components & Libraries
- [Framer Motion](https://www.framer.com/motion/) 12.23.12
- [React Icons](https://react-icons.github.io/react-icons/) 5.5.0
- [React Markdown](https://github.com/remarkjs/react-markdown) 10.1.0
- [React Syntax Highlighter](https://github.com/react-syntax-highlighter/react-syntax-highlighter) 15.6.6
- [KaTeX](https://katex.org/) 0.16.11
- [React Split](https://github.com/nathancahill/split) 2.0.14

### Development Tools
- [ESLint](https://eslint.org/) 9.30.1
- [GitHub Pages](https://pages.github.com/) (Deployment)

## Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. Clone the repo
   ```sh
   git clone https://github.com/namandhakad712/Discere.git
   ```
2. Navigate to the project directory
   ```sh
   cd Discere
   ```
3. Install NPM packages
   ```sh
   npm install
   ```
4. Enter your Gemini API key in the `.env` file (copy from `.env.example` if needed)
5. Run the development server
   ```sh
   npm run dev
   ```

### Deployment

To build and deploy the application:

```bash
# Build the application
npm run build

# Preview the build locally
npm run preview

# Deploy to GitHub Pages
npm run deploy
```

The application will be available at `http://localhost:5173/` (or the next available port) during development.

## Usage

1. Start by typing your question or topic in the chat input
2. You can also upload files to provide context for your learning materials
3. Ask Discere to generate learning materials by requesting specific types:
   - "Create flashcards about..."
   - "Make a quiz on..."
   - "Generate notes for..."
   - "Create fill-in-the-blanks exercises about..."
4. Interact with the generated learning materials in the right panel

## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

Distributed under the MIT License. See `LICENSE` for more information.

## Contact

Naman Dhakad - [@namandhakad712](https://github.com/namandhakad712)

Project Link: [https://github.com/namandhakad712/Discere](https://github.com/namandhakad712/Discere)
