# Food Menu Extractor

A full-stack application that extracts food menu items from text files using Google's Gemini 2.5 Flash AI.

## Project Structure

This project is organized into three main folders:

- **frontend**: React-based user interface for file upload and displaying results
- **backend**: Express.js API server that processes files using Gemini AI
- **database**: PostgreSQL database client for storing and retrieving extracted menu data

## Setup Instructions

### Prerequisites

- Node.js (v18 or later)
- PostgreSQL database
- Google AI Studio account (for Gemini API key)

### Environment Variables

#### Backend (.env file in backend directory)
```
PORT=3001
GOOGLE_GEMINI_API_KEY=your_gemini_api_key_here
DATABASE_URL=your_postgres_connection_string_here
CORS_ORIGIN=http://localhost:3000
```

#### Database (.env file in database directory)
```
PGUSER=your_postgres_username
PGHOST=your_postgres_host
PGPASSWORD=your_postgres_password
PGDATABASE=your_postgres_database
PGPORT=5432
```

### Installation & Running

1. **Frontend Setup**:
   ```
   cd frontend
   npm install
   npm run dev
   ```
   The frontend will run on http://localhost:3000

2. **Backend Setup**:
   ```
   cd backend
   npm install
   npm run dev or npm start
   ```
   The backend API will run on http://localhost:3001

3. **Database Setup**:
   The database will be initialized automatically when the backend starts.

## Usage

1. Open the frontend application in your browser
2. Upload a text file containing food menu information
   Format should be-
   Name: SOME_NAME
   Description: SOME_DESCRIPTION
   Price: SOME_PRICE
   Category: SOME_CATEGORY
3. The application will process the file and display the extracted menu items

## Design & Architecture Decisions

### Frontend
- **Next.js & React**
- **TypeScript**
- **Component-Based Architecture**

### Backend
- **Express.js**
- **Multer**
- **Gemini 2.5 Flash**

### Database
- **PostgreSQL**
- **Connection Pooling**
- **Structured Schema**

## Assumptions & Limitations

### Assumptions
- Text files contain recognizable food menu items
- Users have a valid Gemini API key with access to the 2.5 Flash model
- PostgreSQL database is properly configured and accessible

### Limitations
- Currently only supports .txt file format
- Menu extraction accuracy depends on the quality of the input text in the given format above
- Database operations may fail if PostgreSQL is not properly configured

## Technologies Used

- **Frontend**: React, TypeScript, Next.js
- **Backend**: Express.js, Node.js
- **Database**: PostgreSQL
- **AI**: Google Gemini 2.5 Flash API