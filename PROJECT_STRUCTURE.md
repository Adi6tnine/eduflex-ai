# 📁 EduFlex AI - Project Structure

## 🏗️ Directory Structure

```
EduFlexAI/
├── 📁 api/                    # API modules
│   └── generate.js            # AI timetable generation logic
├── 📁 data/                   # JSON data storage
│   ├── assessments.json       # Assessment schedules
│   ├── courses.json          # Course information
│   ├── faculty.json          # Faculty member details
│   ├── faculty-subjects.json # Faculty-course assignments
│   ├── student-courses.json  # Student enrollments
│   ├── students.json         # Student records
│   └── timetables.json       # Generated timetables
├── 📄 data-storage.js         # JSON storage system (CRUD operations)
├── 📄 index.html             # Main frontend application
├── 📄 script.js              # Frontend JavaScript logic
├── 📄 server.js              # Express.js server and API routes
├── 📄 style.css              # CSS styles and themes
├── 📄 languages.json         # Multi-language translations
├── 📄 package.json           # Node.js dependencies and scripts
├── 📄 package-lock.json      # Dependency lock file
├── 📄 .env                   # Environment variables (create this)
└── 📄 README.md              # Project documentation
```

## 📋 File Descriptions

### Core Application Files
- **`server.js`** - Main server file with Express.js setup and all API routes
- **`data-storage.js`** - JSON file storage system with complete CRUD operations
- **`index.html`** - Frontend application with all UI components
- **`script.js`** - Frontend JavaScript with all functionality
- **`style.css`** - CSS styles, themes, and responsive design

### API Module
- **`api/generate.js`** - AI timetable generation using Gemini API

### Data Storage
- **`data/`** - Directory containing all JSON data files
- **`*.json`** - Individual data files for each entity type

### Configuration
- **`package.json`** - Node.js project configuration and dependencies
- **`.env`** - Environment variables (create this file)

### Internationalization
- **`languages.json`** - Multi-language support (English/Hindi)

## 🎯 Key Features by File

### Server (`server.js`)
- Express.js server setup
- RESTful API endpoints for all CRUD operations
- AI timetable generation endpoint
- Static file serving
- Error handling and validation

### Data Storage (`data-storage.js`)
- Complete CRUD operations for all entities
- Automatic JSON file management
- Data validation and error handling
- Relationship management between entities

### Frontend (`index.html` + `script.js`)
- Responsive web interface
- Course management with NEP 2020 compliance
- Faculty and student management
- Assessment scheduling
- AI timetable generation
- Multi-language support
- Theme switching (light/dark)

### AI Integration (`api/generate.js`)
- Gemini AI integration
- Timetable optimization algorithms
- Conflict resolution
- Constraint handling

## 🔧 Dependencies

### Production Dependencies
- **express** - Web server framework
- **@google/generative-ai** - Gemini AI integration
- **node-fetch** - HTTP client for API calls

### No Database Required
- Uses JSON file storage instead of traditional databases
- No PostgreSQL, MySQL, or MongoDB needed
- No Supabase or other cloud database services required

## 🚀 Quick Start

1. **Install Dependencies**: `npm install`
2. **Create .env file**: Add your Gemini API key
3. **Start Server**: `npm start`
4. **Open Browser**: Go to `http://localhost:5000`

## 📊 Data Flow

1. **Frontend** → **API Endpoints** → **Data Storage** → **JSON Files**
2. **AI Generation** → **Gemini API** → **Timetable Creation** → **JSON Storage**
3. **Real-time Updates** → **Immediate Persistence** → **File System**

## 🎯 Architecture

- **Frontend**: Vanilla HTML/CSS/JavaScript (no frameworks)
- **Backend**: Node.js with Express.js
- **Storage**: JSON file-based storage
- **AI**: Google Gemini API integration
- **Deployment**: Any Node.js hosting platform
