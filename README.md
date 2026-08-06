# 🌐 AI Interview Preparation Platform

An intelligent interview preparation application powered by AI, designed to help job candidates prepare for their interviews with personalized technical and behavioral questions, mock answers, and structured learning roadmaps.

## 🎯 Features

- **AI-Powered Interview Questions**: Generate technical and behavioral questions tailored to specific job descriptions
- **Resume Analysis**: Upload and analyze your resume to extract relevant skills and experience
- **Personalized Preparation**: Get interview guidance based on your job description, resume, and self-description
- **Comprehensive Reports**: Receive detailed interview preparation reports including:
  - Technical interview questions with model answers and interview intentions
  - Behavioral interview questions with contextual guidance
  - Personalized learning roadmaps with day-by-day focus areas
- **User Authentication**: Secure login and registration system
- **Modern UI**: Clean, responsive interface built with React and Tailwind CSS


## 🌐 Live Demo

- **Frontend**: https://gen-ai-omega-liart.vercel.app


## 🏗️ Project Structure

```
GenAi/
├── BackendFastAPI/          # Python FastAPI backend
│   ├── main.py              # Application entry point
│   ├── requirements.txt      # Python dependencies
│   ├── vercel.json          # Deployment configuration
│   └── app/
│       ├── configs/         # Configuration modules
│       │   └── database.py   # MongoDB connection
│       ├── controllers/      # Business logic controllers
│       │   ├── auth_controller.py
│       │   └── interview_controller.py
│       ├── middlewares/      # Authentication middleware
│       ├── models/           # Data models
│       │   ├── user.py
│       │   ├── blacklistmodel.py
│       │   └── interview_report.py
│       ├── routes/           # API endpoints
│       │   ├── auth.py
│       │   └── interview.py
│       └── services/         # Business services
│           └── ai_service.py # AI integration
│
└── frontend/                # React + Vite frontend
    ├── package.json         # Node dependencies
    ├── vite.config.js       # Vite configuration
    ├── tailwind.config.js   # Tailwind CSS configuration
    ├── vercel.json          # Deployment configuration
    └── src/
        ├── main.jsx         # React entry point
        ├── App.jsx          # Main App component
        ├── app.router.jsx   # Route definitions
        ├── index.css        # Global styles
        ├── components/      # Reusable components
        │   └── Loader.jsx
        ├── features/
        │   ├── auth/        # Authentication module
        │   │   ├── auth.context.jsx
        │   │   ├── hooks/
        │   │   ├── pages/
        │   │   └── services/
        │   └── ai/          # Interview AI module
        │       ├── interview.context.jsx
        │       ├── hooks/
        │       ├── pages/
        │       ├── services/
        │       └── styles/
        └── styles/          # Global style definitions
```

## 🚀 Getting Started

### Prerequisites

- **Backend**: Python 3.8+, pip
- **Frontend**: Node.js 16+, npm or pnpm
- **Database**: MongoDB instance (local or cloud)
- **API Keys**: 
  - `GROQ_API_KEY` for AI model access
  - `JWT_SECRET` for authentication
  - `MONGODB_URI` for database connection

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd BackendFastAPI
   ```

2. Create and activate a virtual environment:
   ```bash
   python -m venv .venv
   .venv\Scripts\activate  # On Windows
   source .venv/bin/activate  # On macOS/Linux
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Create a `.env` file in the `BackendFastAPI` directory with your environment variables:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret_key
   GROQ_API_KEY=your_groq_api_key
   ```

5. Run the development server:
   ```bash
   uvicorn main:app --reload --port 8000
   ```

   The API will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   # or
   pnpm install
   ```

3. Create a `.env.local` file with your API configuration:
   ```env
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

4. Run the development server:
   ```bash
   npm run dev
   # or
   pnpm dev
   ```

   The application will be available at `http://localhost:5173`

## 📚 API Documentation

The backend provides the following main API endpoints:

### Authentication (`/api/auth`)
- `POST /login` - User login
- `POST /register` - User registration
- `POST /logout` - User logout

### Interview (`/api/interview`)
- `POST /generate-report` - Generate interview preparation report
  - Accepts: job_description, self_description, resume (PDF file)
  - Returns: AI-generated interview questions, answers, and roadmap

## 🛠️ Tech Stack

### Backend
- **Framework**: FastAPI
- **Database**: MongoDB
- **Authentication**: JWT (python-jose)
- **Password Hashing**: bcrypt
- **AI Integration**: Groq API with LangChain
- **PDF Processing**: pypdf
- **Server**: Uvicorn

### Frontend
- **Framework**: React 19
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router v8
- **HTTP Client**: Axios
- **Linting**: Oxlint

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- CORS middleware for secure cross-origin requests
- Token blacklisting for logout functionality
- Protected API routes with authentication middleware
- Secure file upload validation (PDF only, 5MB max)

## 📦 Environment Variables

### Backend
```env
MONGODB_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_secret_key>
GROQ_API_KEY=<your_groq_api_key>
```

### Frontend
```env
VITE_API_BASE_URL=<backend_api_url>
```

## 🚢 Deployment

Both backend and frontend are configured for deployment on **Vercel**.

### Backend Deployment
```bash
vercel --prod
```

### Frontend Deployment
```bash
npm run build
vercel --prod
```

Refer to `vercel.json` in each directory for detailed deployment configuration.

## 📋 Development Workflow

1. **Backend Development**: Make changes in `BackendFastAPI/app/` and test with Uvicorn
2. **Frontend Development**: Make changes in `frontend/src/` and use Vite's hot reload
3. **Testing**: Run integration tests between frontend and backend
4. **Building**: Use `npm run build` for frontend and Docker for backend production build
5. **Deployment**: Push changes to trigger Vercel deployment

## 🔄 Data Flow

1. User logs in or registers via the frontend
2. User provides resume (PDF), job description, and self-description
3. Frontend sends data to backend `/api/interview/generate-report`
4. Backend processes the resume and uses Groq AI to generate:
   - Technical interview questions with model answers
   - Behavioral questions with intentions
   - Personalized learning roadmap
5. Report is stored in MongoDB and displayed in the frontend
6. User can view, manage, and track their interview preparation progress

## 📝 License

This project is open source and available under the MIT License.

---

**Last Updated**: August 2026  
**Version**: 1.0.0
