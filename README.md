# Prepilot AI

An AI-powered interview preparation and candidate assessment platform that analyzes resumes and job descriptions to generate personalized interview assessment reports.

## Features

- User authentication and authorization
- Resume upload (PDF)
- Resume content extraction
- AI-powered resume and job description analysis
- Automated interview assessment report generation
- Structured AI responses using Zod
- Docker-based application setup

## Tech Stack

**Frontend**
- React.js
- JavaScript
- SCSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose

**AI Integration**
- Google Gemini API
- Zod
- PDF Parse

**DevOps**
- Docker

## Project Structure

```text
Prepilot-AI/
├── Frontend/
├── Backend/
├── Dockerfile
├── .gitignore
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/prepilot-ai.git
cd prepilot-ai
```

Install backend dependencies:

```bash
cd Backend
npm install
```

Install frontend dependencies:

```bash
cd ../Frontend
npm install
```

## Environment Variables

Create `.env` files in the appropriate directories.

Configure the required variables, such as:

- MongoDB connection URI
- Google Gemini API key
- JWT secret
- Frontend API URL

Never commit your actual `.env` files or API keys.

## Running Locally

Start the backend:

```bash
cd Backend
npm run dev
```

Start the frontend in another terminal:

```bash
cd Frontend
npm run dev
```

## Docker

Docker configuration is included in this repository.

Refer to the Dockerfile and project configuration for container setup.

## Future Improvements

- Enhanced interview feedback
- More detailed candidate assessment
- Additional AI-powered interview preparation features

## Author

Rishikesh Kale
