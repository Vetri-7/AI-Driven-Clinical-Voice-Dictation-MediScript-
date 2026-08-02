# Medical Voice Assistance System

A professional healthcare speech-to-text and medical report generation system built with React, Express, and Faster-Whisper. This application enables medical professionals to record audio consultations and automatically generate structured medical reports with AI-powered analysis.

## Overview

The Medical Voice Assistance System is an integrated platform designed for healthcare environments. It combines:

- **Frontend**: Modern React application with TypeScript for intuitive audio recording and report management
- **Backend**: Express/Node.js API server with comprehensive healthcare data management
- **Speech-to-Text**: Local Faster-Whisper service with Silero VAD for accurate medical transcriptions
- **AI Analysis**: Gemini-powered medical report generation and analysis
- **Security**: Encrypted storage, secure session management, and HIPAA-compatible architecture

## Prerequisites

Before deploying or running this application, ensure you have:

- **Node.js** (v18 or higher)
- **Python** (v3.8 or higher)
- **npm** or **bun** package manager
- **SQLite** (included with Python, no separate installation needed)
- **Git** (for version control)
- **Gemini API Key** (for report generation - get it from [Google AI Studio](https://makersuite.google.com/app/apikey))

## Quick Start Guide

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd voice_assistance

# Install Node.js dependencies
npm install

# Install Python dependencies for STT service
python -m pip install -r stt_service/requirements.txt
```

### 2. Set Up Environment Variables

Create a `.env` file in the project root directory:

```env
# Server Configuration
PORT=4000
CLIENT_ORIGIN=http://localhost:8080
VITE_API_BASE_URL=http://localhost:4000

# Security
JWT_SECRET=replace-with-a-long-random-secret
SESSION_SECRET=replace-with-a-long-random-cookie-secret
ENCRYPTION_KEY=replace-with-a-long-random-encryption-secret
COOKIE_SECURE=false
TRUST_PROXY=false

# Speech-to-Text Service
STT_SERVICE_URL=http://127.0.0.1:9000
STT_AUTO_START=true
STT_STARTUP_TIMEOUT_MS=45000
STT_TIMEOUT_MS=300000
STT_MAX_CONCURRENT_JOBS=1
STT_MAX_QUEUE_SIZE=16
STT_RETRY_DELAYS_MS=1000,3000,5000
STT_CHUNK_DURATION_SECONDS=45
PYTHON_BIN=python

# AI/Medical Report Generation
GEMINI_API_KEY=your-gemini-api-key-here
GEMINI_MODEL=gemini-1.5-flash
GEMINI_TIMEOUT_MS=45000
GEMINI_RETRY_DELAYS_MS=1000,3000

# File & Storage
MEDICAL_AUDIO_MAX_SIZE_MB=50
RATE_LIMIT_MAX_REQUESTS=100
```

### 3. Initialize Database

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 4. Running the Application

You'll need to run **three services** in separate terminal windows:

#### Terminal 1: Start the Backend API Server

```bash
npm run server
```

This starts the Express API server on `http://localhost:4000`. The server handles:
- User authentication and session management
- Audio file uploads and storage
- Database operations via Prisma
- Integration with STT and AI services

#### Terminal 2: Start the Speech-to-Text Service

```bash
npm run stt:server
```

This starts the Python FastAPI service on `http://127.0.0.1:9000`. The service handles:
- Real-time speech-to-text transcription using Faster-Whisper
- Voice Activity Detection (Silero VAD)
- Audio chunk processing and worker pool management
- Transcript cleaning and formatting

#### Terminal 3: Start the Frontend Development Server

```bash
npm run dev
```

This starts the Vite development server on `http://localhost:8080`. The frontend provides:
- Audio recording interface
- Real-time transcription display
- Medical report creation and management
- User authentication and dashboard

#### Python STT Service Configuration

For the STT service, you can configure these environment variables in your `.env`:

```env
WHISPER_MODEL=small
WHISPER_DEVICE=cpu
WHISPER_COMPUTE_TYPE=int8
STT_WORKER_COUNT=4
STT_PORT=9000
STT_MAX_UPLOAD_MB=100
```

**Recommended settings:**
- `WHISPER_MODEL`: Use `tiny` for speed, `small` for balance, `medium` for accuracy
- `WHISPER_DEVICE`: `cpu` for compatibility, `cuda` if you have NVIDIA GPU
- `WHISPER_COMPUTE_TYPE`: `int8` for reduced memory, `float32` for higher accuracy

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                      React Frontend (Port 5000)                 │
│              User Interface for Audio & Report Management       │
└─────────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                  Express API Server (Port 4000)                 │
│           Routes │ Middleware │ Services │ Database             │
└─────────────────────────────────────────────────────────────────┘
                    ▼                              ▼
    ┌──────────────────────────────┐  ┌──────────────────────────────┐
    │   STT Service (Port 9000)    │  │    Gemini AI Service         │
    │                              │  │  (Medical Report Generation) │
    │  Faster-Whisper             │  │  (Remote API)                │
    │  Silero VAD                 │  │                              │
    │  Audio Processing           │  └──────────────────────────────┘
    └──────────────────────────────┘
```

## Project Structure

```
voice_assistance/
├── server/                    # Express backend
│   ├── routes/               # API endpoint definitions
│   ├── middleware/           # Express middleware (auth, logging, etc.)
│   ├── services/             # Business logic (audio, transcription, reports)
│   ├── lib/                  # Database and utilities
│   └── index.js              # Server entry point
├── stt_service/              # Python STT microservice
│   ├── server.py             # FastAPI application
│   ├── transcriber.py        # Faster-Whisper integration
│   ├── vad.py                # Voice Activity Detection
│   ├── transcription_worker.py # Worker pool management
│   └── requirements.txt       # Python dependencies
├── src/                       # React frontend (Vite + TypeScript)
│   ├── components/           # Reusable UI components
│   ├── pages/               # Page components
│   ├── services/            # Frontend API services
│   ├── utils/               # Utility functions
│   ├── App.tsx              # Main app component
│   └── main.tsx             # React entry point
├── medical-ai-module/        # Medical AI integration
│   ├── services/            # Medical analysis services
│   ├── models/              # Medical data models
│   └── ui/                  # Medical-specific UI components
├── prisma/                   # Database configuration
│   ├── schema.prisma         # Data models
│   └── migrations/           # Database migration history
├── public/                   # Static assets
└── scripts/                  # Automation scripts
```

## Available Commands

```bash
# Development
npm run dev              # Start Vite frontend dev server
npm run server          # Start Express API server
npm run stt:server      # Start Python STT service

# Database
npm run prisma:generate # Generate Prisma client
npm run prisma:migrate  # Run database migrations
npm run prisma:push     # Push schema to database

# Testing & Quality
npm test                # Run tests with Vitest
npm test:watch          # Watch mode testing
npm run lint            # Run ESLint checks
npm run build           # Build frontend for production
npm run preview         # Preview production build
```

## Configuration & Customization

### Database

The application uses SQLite by default. The database file is located at `database/app.db`. To modify the database schema, edit `prisma/schema.prisma` and run:

```bash
npm run prisma:migrate
```

### Audio Processing

Adjust audio processing settings in `.env`:
- `STT_CHUNK_DURATION_SECONDS`: Split large files into this duration (default: 45 seconds)
- `MEDICAL_AUDIO_MAX_SIZE_MB`: Maximum allowed audio file size (default: 50 MB)
- `STT_MAX_CONCURRENT_JOBS`: Parallel processing jobs (default: 1)

### Rate Limiting

Adjust API rate limiting in `.env`:
- `RATE_LIMIT_MAX_REQUESTS`: Requests allowed per window (default: 100)

## Security Considerations

- **Encryption**: All sensitive data is encrypted at rest using the `ENCRYPTION_KEY`
- **Authentication**: JWT-based session management with secure cookie settings
- **CORS**: Configured to accept requests only from `CLIENT_ORIGIN`
- **CSRF Protection**: Built-in CSRF token validation
- **Rate Limiting**: DDoS protection via request rate limiting
- **Data Privacy**: Medical data stored in encrypted private directories

## Troubleshooting

### STT Service Won't Start

```bash
# Verify Python is installed
python --version

# Reinstall Python dependencies
python -m pip install --force-reinstall -r stt_service/requirements.txt

# Check if port 9000 is available
# On Windows: netstat -ano | findstr :9000
# On macOS/Linux: lsof -i :9000
```

### Database Migration Errors

```bash
# Reset database (WARNING: Deletes all data)
rm database/app.db
npm run prisma:migrate
```

### API Connection Issues

- Ensure all three services are running
- Check that `VITE_API_BASE_URL` matches your backend port (4000)
- Verify `STT_SERVICE_URL` is correct (127.0.0.1:9000)
- Check browser console and server logs for errors

## Performance Tips

- Use `WHISPER_MODEL=tiny` for faster transcription (less accurate)
- Enable GPU support by setting `WHISPER_DEVICE=cuda` if available
- Increase `STT_WORKER_COUNT` for better parallel processing
- Use smaller audio chunks with `STT_CHUNK_DURATION_SECONDS=30`

## License

[Add your license here]

## Support

For issues and questions, please contact the development team or submit an issue in the repository.

## Reliability Features

- Local-only Faster-Whisper with CPU-optimized defaults and automatic device fallback
- Silero VAD removes silence before transcription
- Parallel chunk processing inside the STT microservice
- Queue-backed STT requests with bounded concurrency
- Automatic STT retries after 1s, 3s, and 5s
- Timeout protection for STT jobs
- Chunked WAV processing for long medical uploads
- SSE transcript updates preserved on `/api/medical/transcript/:id/stream`
- Backend health endpoint on `/stt/health`
- Gemini-backed report generation with fallback to deterministic local report assembly
- Encrypted audio/transcript/report storage and audit logging for protected access
- PDF, DOCX, and text report export from the saved report view

## Docker

This repository includes Docker configuration for the frontend and the STT microservice.

- `Dockerfile` (root): multi-stage build for the Vite frontend and serves the production build with `nginx` on port `80`.
- `stt_service/Dockerfile`: container image for the FastAPI STT service (exposes port `9000`).
- `.dockerignore` files to reduce build context.

Quick commands:

Build both images with docker-compose:

```bash
docker-compose build
```

Start services in the foreground:

```bash
docker-compose up
```

Start services in the background:

```bash
docker-compose up -d
```

Stop and remove containers:

```bash
docker-compose down
```

Notes:
- The STT service downloads or loads local Faster-Whisper models at runtime; startup may take additional time and require sufficient RAM/disk.
- Environment variables from the `.env` file are still recommended for configuring ports, secrets, and model settings.

