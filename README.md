# EduFlex AI 🎓

**AI-Powered Smart Timetabling System for Educational Institutions**

*Built for Smart India Hackathon 2025*

[![Live Demo](https://img.shields.io/badge/🚀-Live%20Demo-blue)](https://your-deployment-url.vercel.app)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Smart India Hackathon](https://img.shields.io/badge/SIH-2025-orange.svg)](https://sih.gov.in)

## 📖 Overview

EduFlex AI revolutionizes academic scheduling by leveraging artificial intelligence to generate optimized timetables for universities and educational institutions. Our intelligent system considers faculty availability, course requirements, student schedules, and institutional constraints to create conflict-free, efficient timetables.

### ✨ Key Features

- 🤖 **AI-Powered Generation**: Uses OpenAI GPT-4 for intelligent scheduling decisions
- 🏫 **Multi-Entity Management**: Courses, Faculty, and Students with real-time CRUD operations
- 📊 **Real-time Database**: Supabase integration for instant data synchronization
- 🎨 **Modern UI/UX**: Responsive design with dark/light theme support
- ⚡ **Serverless Architecture**: Scalable backend with API-first design
- 📱 **Mobile Responsive**: Works seamlessly across all devices
- 🔒 **Secure**: Environment-based secrets management and data validation

## 🚀 Live Demo

Experience EduFlex AI in action: **[View Live Demo](https://your-deployment-url.vercel.app)**

*Demo includes sample data and full AI timetable generation capabilities*

## 🏗️ How It Works

```mermaid
graph LR
    A[Frontend UI] --> B[Supabase Database]
    A --> C[Express Server]
    C --> D[OpenAI GPT-4 API]
    D --> C
    C --> A
    B --> A
```

1. **Data Management**: Users input courses, faculty, and students via the web interface
2. **Real-time Storage**: All data is instantly saved to Supabase PostgreSQL database
3. **AI Processing**: When generating timetables, data is sent to our secure API
4. **Intelligent Scheduling**: OpenAI GPT-4 processes constraints and generates optimal schedules
5. **Result Display**: AI-generated timetables are displayed with detailed analytics
6. **Persistence**: Generated timetables are saved to the database for future reference

## 🛠️ Technology Stack

### Frontend
- **HTML5 / CSS3 / Vanilla JavaScript**
- **Supabase Client**: Real-time database operations
- **Responsive Design**: CSS Grid, Flexbox, CSS Variables
- **Theme System**: Dynamic light/dark mode switching

### Backend
- **Node.js / Express.js**: RESTful API server
- **OpenAI GPT-4**: AI-powered timetable generation
- **Environment Variables**: Secure credentials management

### Database
- **Supabase (PostgreSQL)**: Real-time database with instant sync
- **Row Level Security**: Built-in security and access control

## 📦 Quick Setup

### Prerequisites

- Node.js 18+ installed
- Supabase account and project
- OpenAI API key
- Git installed

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/eduflex-ai.git
cd eduflex-ai
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Database Setup

Run the SQL schema in your Supabase project:

```sql
-- Copy and paste the contents of schema.sql into your Supabase SQL editor
-- This creates tables for courses, faculty, students, and timetables
```

### 4. Environment Configuration

Create a `.env` file in the root directory:

```env
# OpenAI Configuration
OPENAI_API_KEY=sk-your-openai-api-key-here

# Supabase Configuration  
SUPABASE_URL=https://your-project-id.supabase.co
SUPABASE_ANON_KEY=your-supabase-anon-key

# Server Configuration
PORT=5000
```

### 5. Start Development Server

```bash
npm start
# or
node server.js
```

Open [http://localhost:5000](http://localhost:5000) to view the application.

## 🌐 Deployment Guide

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Import to Vercel**
   - Visit [vercel.com](https://vercel.com)
   - Click "New Project" and import your GitHub repository
   - Vercel will auto-detect the Node.js project

3. **Configure Environment Variables**
   - In Vercel dashboard, go to Project Settings → Environment Variables
   - Add all variables from your `.env` file:
     - `OPENAI_API_KEY`
     - `SUPABASE_URL`
     - `SUPABASE_ANON_KEY`

4. **Deploy**
   - Click "Deploy" and wait for build completion
   - Your app will be live at `https://your-project.vercel.app`

### Deploy to Netlify

1. **Build Command**: `npm run build` (if using build process)
2. **Publish Directory**: `./` (root directory)
3. **Environment Variables**: Add the same variables as Vercel
4. **Deploy**: Connect GitHub repo and deploy

### Deploy to Railway

1. **Connect Repository**: Link your GitHub repo to Railway
2. **Environment Variables**: Set in Railway dashboard
3. **Deploy**: Railway will auto-deploy on code changes

## 🎯 API Endpoints

### Generate Timetable
```http
POST /api/generate
Content-Type: application/json

{
  "courses": [...],
  "faculty": [...], 
  "students": [...],
  "constraints": {...}
}
```

### Get Configuration
```http
GET /api/config
```

## 🔧 Configuration Options

### Timetable Generation Parameters

```json
{
  "maxHoursPerDay": 8,
  "breakDuration": 30,
  "workingDays": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  "timeSlots": ["9:00-10:00", "10:00-11:00", "11:00-12:00"],
  "customConstraints": {...}
}
```

## 🤝 Contributing

We welcome contributions to EduFlex AI! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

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

## 👥 Team

- **[Your Name]** - Full Stack Developer & AI Integration
- **[Team Member 2]** - Frontend Developer & UI/UX Design
- **[Team Member 3]** - Backend Developer & Database Design
- **[Team Member 4]** - AI Researcher & Algorithm Optimization
- **[Team Member 5]** - Project Manager & Documentation
- **[Team Member 6]** - Quality Assurance & Testing

## 📞 Support

For support, email support@eduflex-ai.com or create an issue in this repository.

## 🙏 Acknowledgments

- [OpenAI](https://openai.com) for GPT-4 API
- [Supabase](https://supabase.com) for real-time database
- [Vercel](https://vercel.com) for deployment platform
- Smart India Hackathon organizers for the opportunity

---

<div align="center">
  <p><strong>Made with ❤️ for Smart India Hackathon 2025</strong></p>
  <p>🚀 <a href="https://your-deployment-url.vercel.app">Try EduFlex AI Now</a> 🚀</p>
</div>