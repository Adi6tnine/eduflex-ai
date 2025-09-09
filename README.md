# 🎓 EduFlex AI - Smart Timetabling System

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18%2B-green.svg)](https://nodejs.org/)
[![NEP 2020](https://img.shields.io/badge/NEP-2020%20Compliant-blue.svg)](https://www.education.gov.in/en/nep-new)

**AI-Powered Smart Timetabling System for Educational Institutions**

EduFlex AI revolutionizes academic scheduling by leveraging artificial intelligence to generate optimized timetables for universities and educational institutions. Our intelligent system considers faculty availability, course requirements, student schedules, and institutional constraints to create conflict-free, efficient timetables.

## ✨ Key Features

### 🤖 AI-Powered Generation
- **Smart Scheduling**: Uses Google Gemini AI for intelligent timetable generation
- **Conflict Resolution**: Automatic detection and resolution of scheduling conflicts
- **Constraint Optimization**: Considers faculty availability, room capacity, and preferences
- **NEP 2020 Compliance**: Full support for New Education Policy requirements

### 📊 Complete Management System
- **Course Management**: Add, edit, delete courses with NEP 2020 compliance
- **Faculty Management**: Complete faculty database with contact information
- **Student Management**: Student records and enrollment tracking
- **Faculty-Course Assignment**: Link faculty to courses they teach
- **Elective Management**: NEP 2020 compliant elective enrollment system
- **Assessment Scheduling**: Schedule quizzes, exams, and assignments

### 🎨 Modern Interface
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Theme Support**: Light and dark mode switching
- **Multi-language**: English and Hindi support
- **Real-time Updates**: Instant data synchronization
- **User-friendly**: Intuitive interface for easy navigation

### 💾 Data Storage
- **JSON File Storage**: No database setup required
- **Real-time Persistence**: Data saved instantly
- **Portable**: Easy to backup and move data
- **Reliable**: No connection issues or downtime

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Google Gemini API key (for AI features)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EduFlexAI
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   GEMINI_API_KEY=your-gemini-api-key-here
   PORT=5000
   ```

4. **Start the application**
   ```bash
   npm start
   ```

5. **Open your browser**
   Go to `http://localhost:5000`

## 🎯 How It Works

### 1. Data Management
Users input courses, faculty, and students via the web interface. All data is stored in JSON files for instant access and reliability.

### 2. AI Processing
When generating timetables, data is sent to Google Gemini AI, which processes constraints and generates optimal schedules.

### 3. Result Display
AI-generated timetables are displayed with detailed analytics, conflict resolution, and optimization recommendations.

### 4. Data Persistence
Generated timetables are saved to JSON files for future reference and can be exported or shared.

## 🏗️ Project Structure

```
EduFlexAI/
├── 📁 api/                    # API modules
│   └── generate.js            # AI timetable generation
├── 📁 data/                   # JSON data storage
│   ├── assessments.json       # Assessment schedules
│   ├── courses.json          # Course information
│   ├── faculty.json          # Faculty details
│   ├── faculty-subjects.json # Faculty-course assignments
│   ├── student-courses.json  # Student enrollments
│   ├── students.json         # Student records
│   └── timetables.json       # Generated timetables
├── 📄 data-storage.js         # JSON storage system
├── 📄 index.html             # Frontend application
├── 📄 script.js              # Frontend JavaScript
├── 📄 server.js              # Express.js server
├── 📄 style.css              # CSS styles
├── 📄 languages.json         # Multi-language support
└── 📄 package.json           # Dependencies
```

## 🔧 API Endpoints

### Courses
- `GET /api/courses` - Get all courses
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Faculty
- `GET /api/faculty` - Get all faculty
- `POST /api/faculty` - Create new faculty member
- `PUT /api/faculty/:id` - Update faculty member
- `DELETE /api/faculty/:id` - Delete faculty member

### Students
- `GET /api/students` - Get all students
- `POST /api/students` - Create new student
- `PUT /api/students/:id` - Update student
- `DELETE /api/students/:id` - Delete student

### Additional Endpoints
- `GET /api/faculty-subjects` - Get faculty-course assignments
- `POST /api/faculty-subjects` - Create new assignment
- `GET /api/student-courses` - Get student enrollments
- `POST /api/student-courses` - Create new enrollment
- `GET /api/assessments` - Get all assessments
- `POST /api/assessments` - Create new assessment
- `GET /api/timetables` - Get all timetables
- `POST /api/timetables` - Save new timetable
- `POST /api/generate` - Generate AI timetable

## 🎓 NEP 2020 Compliance Features

### Course Categories
- **Core Courses**: Essential curriculum
- **Elective Courses**: Student choice-based
- **Skill Development**: Practical skills
- **Vocational Training**: Industry-relevant
- **Sports & Physical Education**: Health and fitness
- **Value Education**: Ethics and values

### Credit System
- **CBCS Implementation**: Choice Based Credit System
- **Flexible Credits**: 1-10 credits per course
- **Multidisciplinary**: Cross-departmental courses
- **Semester-wise**: 1st to 8th semester support

## 🌐 Deployment Options

### 1. Vercel (Recommended)
- **Zero Configuration**: Automatic deployment
- **Global CDN**: Fast loading worldwide
- **Environment Variables**: Easy configuration
- **Free Tier**: Perfect for small to medium institutions

### 2. Netlify
- **Static Site Hosting**: Reliable performance
- **Form Handling**: Built-in form processing
- **Environment Variables**: Secure configuration
- **Free Tier**: Great for educational projects

### 3. Railway
- **Full-Stack Hosting**: Complete application hosting
- **Database Support**: If you want to add a database later
- **Environment Variables**: Easy configuration
- **Pay-as-you-go**: Cost-effective scaling

### 4. Heroku
- **Container Platform**: Reliable hosting
- **Add-ons**: Easy database integration
- **Environment Variables**: Secure configuration
- **Free Tier**: Available for small projects

### 5. DigitalOcean App Platform
- **Managed Platform**: Easy deployment
- **Auto-scaling**: Handles traffic spikes
- **Environment Variables**: Secure configuration
- **Cost-effective**: Great value for money

## 🔧 Configuration

### Environment Variables
```env
# Google Gemini Configuration (Required for AI features)
GEMINI_API_KEY=your-gemini-api-key-here

# Server Configuration
PORT=5000
```

### Getting Your Gemini API Key
1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Create a new API key
3. Copy the key and add it to your `.env` file

## 📱 Usage Guide

### Adding Courses
1. Navigate to "Courses" section
2. Fill out the course form with NEP 2020 details
3. Include credits, department, and semester information
4. Mark as multidisciplinary if applicable

### Managing Faculty
1. Go to "Faculty" section
2. Add faculty members with contact details
3. Assign courses to faculty members
4. Set primary instructors for courses

### Student Management
1. Visit "Students" section
2. Add student records
3. Enroll students in elective courses
4. Track academic progress

### AI Timetable Generation
1. Click "AI Hub" in navigation
2. Configure generation parameters
3. Click "Generate Timetable"
4. View and save the AI-generated schedule

## 🤝 Contributing

We welcome contributions to EduFlex AI! Please see our contributing guidelines for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🏆 Smart India Hackathon 2025

EduFlex AI is proudly developed for Smart India Hackathon 2025, addressing the critical need for intelligent academic scheduling in educational institutions across India.

### Problem Statement
**Smart Timetable Generation for Educational Institutions**

Educational institutions face significant challenges in creating conflict-free, optimized timetables that accommodate faculty availability, course requirements, and resource constraints. Manual timetabling is time-consuming, error-prone, and often results in suboptimal schedules.

### Our Solution
EduFlex AI automates this complex process using artificial intelligence, creating optimal timetables in minutes while considering all institutional constraints and preferences.

## 📞 Support

For support, email support@eduflex-ai.com or create an issue in this repository.

## 🙏 Acknowledgments

- [Google AI](https://ai.google.dev/) for Gemini API
- [Express.js](https://expressjs.com/) for the web framework
- Smart India Hackathon organizers for the opportunity

---

<div align="center">
  <p><strong>Made with ❤️ for Smart India Hackathon 2025</strong></p>
  <p>🚀 <a href="https://your-deployment-url.vercel.app">Try EduFlex AI Now</a> 🚀</p>
</div>"# eduflex-ai" 
