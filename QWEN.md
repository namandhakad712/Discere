# Project Analysis: Discere

**Discere** is an innovative, AI-powered web application designed to transform conversations into interactive learning experiences. It dynamically creates educational materials such as quizzes, flashcards, and notes directly from chat interactions.

> **Note**: This project was originally named "Echo" and has been converted to "Discere" with all branding and references updated throughout the codebase.

## Key Features

- **AI Chat Interface**: Engage in conversations with a powerful AI to explore topics and ask questions
- **Dynamic Content Generation**: Instantly generate various types of learning materials:
  - Multiple-Choice Quizzes
  - Flashcards
  - Fill-in-the-Blanks exercises
  - Structured Notes
- **Responsive Design**: Seamless experience across desktop and mobile devices with a split-screen layout
- **Modern Tech Stack**: Built with React and Tailwind CSS for a fast, reliable, and scalable application

## Tech Stack

### Frontend
- **Framework**: React (v19.1.0)
- **Build Tool**: Vite (v7.0.4)
- **Language**: JavaScript (ES6+)
- **Styling**: Tailwind CSS (v4.1.11)
- **State Management**: React Hooks
- **Routing**: React Router DOM (v7.7.1)

### AI Integration
- **Google Generative AI**: @google/generative-ai (v0.24.1)
- **Model**: Gemini 2.5 Flash

### UI Components & Libraries
- **Animations**: Framer Motion (v12.23.12)
- **Icons**: React Icons (v5.5.0)
- **Markdown Rendering**: React Markdown (v10.1.0)
- **Syntax Highlighting**: React Syntax Highlighter (v15.6.6)
- **Math Rendering**: KaTeX (v0.16.11), React KaTeX (v3.1.0)
- **Layout**: React Split (v2.0.14)
- **Text Utilities**: React Textarea Autosize (v8.5.9)

### Development Tools
- **Linting**: ESLint (v9.30.1)
- **Deployment**: GitHub Pages (gh-pages v6.3.0)

## Project Structure

```
.
├── public/
│   └── echo-logo.png
├── src/
│   ├── components/
│   │   ├── global/
│   │   ├── mainpage/
│   │   │   ├── chat/
│   │   │   └── right_split/
│   │   └── shared/
│   ├── utilities/
│   │   ├── api.js
│   │   ├── useDebounce.js
│   │   └── useSpeechToText.js
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
├── eslint.config.js
├── .gitignore
└── README.md
```

## Core Functionality

### Main Application (App.jsx)
- Implements responsive split-screen layout using react-split
- Handles drag-and-drop functionality
- Manages state for split-screen visibility
- Adapts UI for mobile and desktop views

### AI Integration (utilities/api.js)
- Handles communication with Google Generative AI
- Implements four main functions:
  - Flashcard generation
  - Multiple-choice quizzes
  - Fill-in-the-blanks exercises
  - Note generation
- Includes file upload capability for context
- Implements proper error handling and loading states

### Chat Interface (components/mainpage/chat/)
- Real-time conversation display
- Input handling with file attachment support
- Message editing capabilities
- Loading indicators and error handling
- Custom scrollbar implementation

### Learning Materials (components/mainpage/right_split/)
- Flashcards component with interactive flip functionality
- Multiple-choice quiz interface with answer validation
- Fill-in-the-blanks exercises with real-time checking
- Notes editor with markdown support

## Development Workflow

### Prerequisites
- Node.js (v18 or later recommended)
- npm package manager

### Setup
1. Clone the repository
2. Install dependencies: `npm install`
3. Add Gemini API key to `.env` file
4. Run development server: `npm run dev`

### Build and Deployment
- Development: `npm run dev`
- Production build: `npm run build`
- Preview build: `npm run preview`
- Deploy to GitHub Pages: `npm run deploy`

## Configuration Files

### package.json
- Defines project metadata and dependencies
- Contains scripts for development, building, and deployment
- Specifies GitHub Pages deployment configuration

### vite.config.js
- Configures Vite build tool
- Integrates React and Tailwind CSS plugins

### eslint.config.js
- Defines code quality standards
- Configures linting rules for JavaScript and React

## Key Implementation Details

1. **Responsive Design**: Uses media queries and dynamic sizing to adapt to different screen sizes
2. **State Management**: Leverages React hooks for component state and side effects
3. **AI Integration**: Implements a three-stage AI processing pipeline for optimal response generation
4. **File Handling**: Supports file uploads with base64 encoding for AI context
5. **Real-time Updates**: Implements smooth scrolling and dynamic UI updates
6. **Accessibility**: Includes proper ARIA attributes and keyboard navigation support

## Performance Considerations

- Uses React.memo and useCallback for optimization
- Implements virtual scrolling for large content
- Efficient state updates with useState and useEffect
- Code splitting through Vite's build optimization
- Lazy loading for non-critical components

## Deployment

The application is configured for deployment to GitHub Pages with automatic build and deployment scripts.

## Conversion from Echo to Discere

This project was originally named "Echo" and has been converted to "Discere" with the following changes:

1. **Project Name Updates**:
   - Updated package.json to change the project name from "echo" to "discere"
   - Updated the homepage URL in package.json
   - Updated README.md to reflect the new project name
   - Updated index.html title from "Echo" to "Discere"

2. **Source Code Updates**:
   - Updated the initial chat message in Chat.jsx to refer to "Discere" instead of "Echo"
   - Updated all AI system instructions in api.js to refer to "Discere" instead of "Echo"
   - Updated the header component to display "Discere" instead of "Echo"
   - Updated the input placeholder text to "Ask Discere" instead of "Ask Echo"
   - Updated all documentation files to reflect the new name

3. **Configuration Updates**:
   - Ran npm install to update package-lock.json with the new project name

> **Note**: The logo file (echo-logo.png) retains its original name for continuity since no new logo was provided. All functional references to "Echo" have been updated to "Discere".