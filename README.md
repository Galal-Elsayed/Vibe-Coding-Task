# Website Idea Generator

An AI-first application that generates website sections based on user prompts. Built with Next.js frontend, NestJS backend, and MongoDB Atlas database.

## Features

- **Frontend (Next.js)**: Modern React application with TypeScript and Tailwind CSS
- **Backend (NestJS)**: RESTful API with MongoDB Atlas integration
- **Database (MongoDB Atlas)**: Cloud-hosted database for storing website ideas and generated sections
- **Clean Architecture**: Modular, scalable codebase designed for AI collaboration
- **Real-time Generation**: Instant AI-generated website sections based on user prompts

## Project Structure

```
├── frontend/                 # Next.js frontend application
│   ├── app/                 # App router pages and components
│   ├── lib/                 # API client and utilities
│   ├── types/               # TypeScript type definitions
│   └── package.json         # Frontend dependencies
├── backend/                 # NestJS backend application
│   ├── src/                 # Source code
│   │   ├── website-ideas/   # Website ideas module
│   │   ├── app.module.ts    # Main application module
│   │   └── main.ts          # Application entry point
│   └── package.json         # Backend dependencies
└── package.json             # Root workspace configuration
```

## Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (cloud database)
- npm or yarn

## Quick Start

1. **Install dependencies**:
   ```bash
   npm run install:all
   ```

2. **Set up environment variables**:
   Create `.env` files in both frontend and backend directories:
   
   Frontend (`.env.local`):
   ```
   NEXT_PUBLIC_API_URL=http://localhost:3001
   ```
   
   Backend (`.env`):
   ```
   MONGODB_URI=mongodb+srv://your-username:your-password@your-cluster.mongodb.net/website-generator
   PORT=3001
   FRONTEND_URL=http://localhost:3000
   ```

3. **Run the development servers**:
   ```bash
   npm run dev
   ```

   This will start both frontend (http://localhost:3000) and backend (http://localhost:3001) servers.

## API Endpoints

### Website Ideas

- `POST /api/website-ideas` - Create a new website idea
- `GET /api/website-ideas` - Get all website ideas
- `GET /api/website-ideas/:id` - Get a specific website idea

### Request/Response Format

**Create Website Idea**:
```json
POST /api/website-ideas
{
  "prompt": "Landing page for a bakery shop"
}
```

**Response**:
```json
{
  "success": true,
  "data": {
    "id": "...",
    "prompt": "Landing page for a bakery shop",
    "sections": [
      {
        "title": "Hero Section",
        "content": "Welcome to our amazing landing page for a bakery shop! We're excited to share our passion and expertise with you. Discover what makes us unique and how we can help bring your vision to life."
      },
      {
        "title": "About Us",
        "content": "We are dedicated professionals committed to delivering exceptional landing page for a bakery shop. With years of experience and a passion for excellence, we strive to exceed your expectations and create memorable experiences."
      },
      {
        "title": "Contact Information",
        "content": "Ready to get started? We'd love to hear from you! Reach out to discuss your landing page for a bakery shop needs and let's create something amazing together."
      }
    ],
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
}
```

## Development

### Frontend Development
```bash
cd frontend
npm run dev
```

### Backend Development
```bash
cd backend
npm run start:dev
```

### Building for Production
```bash
npm run build
```

## Technologies Used

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client for API calls
- **Lucide React** - Icon library

### Backend
- **NestJS** - Progressive Node.js framework
- **Mongoose** - MongoDB object modeling
- **Class Validator** - Validation decorators
- **TypeScript** - Type-safe JavaScript

### Database
- **MongoDB Atlas** - Cloud-hosted NoSQL document database

## Architecture

This project follows clean architecture principles:

- **Separation of Concerns**: Frontend, backend, and database are clearly separated
- **Modular Design**: Each component has its own module with clear responsibilities
- **Type Safety**: Full TypeScript implementation across the stack
- **Error Handling**: Comprehensive error handling with user-friendly messages
- **Loading States**: Proper loading indicators for better UX
- **CORS Configuration**: Properly configured for cross-origin requests

## Troubleshooting

### Common Issues and Solutions

1. **CORS Errors**: 
   - Backend is configured with proper CORS settings for frontend
   - Ensure both servers are running on correct ports

2. **MongoDB Connection Issues**:
   - Verify your MongoDB Atlas connection string
   - Check network connectivity to MongoDB Atlas
   - Ensure IP whitelist includes your development machine

3. **Environment Variables**:
   - Frontend: `NEXT_PUBLIC_API_URL=http://localhost:3001`
   - Backend: `MONGODB_URI=your-mongodb-atlas-connection-string`

4. **Port Conflicts**:
   - Frontend runs on port 3000
   - Backend runs on port 3001
   - Ensure these ports are available

## Recent Fixes

- ✅ **Fixed MongoDB Atlas Connection**: Updated environment configuration
- ✅ **Resolved CORS Issues**: Properly configured cross-origin requests
- ✅ **Updated Next.js Configuration**: Removed deprecated experimental flags
- ✅ **Enhanced Error Handling**: Improved user feedback for network issues
- ✅ **Optimized API Responses**: Consistent JSON response format

## Contributing

This project is designed for AI-first development. The codebase is structured to be easily understood and modified by AI assistants, with:

- Clear file and folder naming conventions
- Comprehensive TypeScript types
- Modular architecture
- Well-documented code
- Consistent formatting and patterns

## License

This project is for educational purposes. 