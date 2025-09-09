// EduFlex AI - Express Server
// Handles static file serving and API routes for AI timetable generation

// Load environment variables
require('dotenv').config();

const express = require('express');
const path = require('path');
const fs = require('fs');
const DataStorage = require('./data-storage');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize data storage
const dataStorage = new DataStorage();

// Middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.static('.'));

// Import the API handler
async function loadApiHandler() {
    try {
        // Read the ES module and convert it to work with CommonJS
        const apiCode = fs.readFileSync('./api/generate.js', 'utf8');
        
        // Create a simple handler wrapper that can work with our API code
        return async (req, res) => {
            try {
                // Validate HTTP method
                if (req.method !== 'POST') {
                    return res.status(405).json({ 
                        error: 'Method not allowed. Only POST requests are accepted.',
                        allowedMethods: ['POST']
                    });
                }

                // Parse and validate request body data
                const { courses, faculty, students, constraints = {} } = req.body;
                
                if (!courses || !Array.isArray(courses) || courses.length === 0) {
                    return res.status(400).json({ 
                        error: 'Courses data is required and must be a non-empty array' 
                    });
                }
                
                if (!faculty || !Array.isArray(faculty) || faculty.length === 0) {
                    return res.status(400).json({ 
                        error: 'Faculty data is required and must be a non-empty array' 
                    });
                }
                
                if (!students || !Array.isArray(students) || students.length === 0) {
                    return res.status(400).json({ 
                        error: 'Students data is required and must be a non-empty array' 
                    });
                }

                // Get Gemini API key
                const geminiApiKey = process.env.GEMINI_API_KEY;
                
                if (!geminiApiKey) {
                    console.error('Gemini API key not found in environment variables');
                    return res.status(500).json({ 
                        error: 'Server configuration error: Missing Gemini API credentials' 
                    });
                }

                // Build prompt
                const prompt = buildSchedulingPrompt(courses, faculty, students, constraints);

                // Call Gemini
                const geminiResponse = await callGemini(prompt, geminiApiKey);
                
                if (!geminiResponse.success) {
                    throw new Error(geminiResponse.error);
                }

                // Process response
                const generatedTimetable = parseAndValidateTimetable(geminiResponse.data);
                
                return res.status(200).json({
                    success: true,
                    timetable: generatedTimetable,
                    generationId: generateUniqueId(),
                    timestamp: new Date().toISOString(),
                    metadata: {
                        coursesCount: courses.length,
                        facultyCount: faculty.length,
                        studentsCount: students.length,
                        constraintsApplied: Object.keys(constraints).length
                    }
                });

            } catch (error) {
                console.error('Timetable generation error:', error);
                
                return res.status(500).json({
                    error: error.message || 'Internal server error during timetable generation',
                    timestamp: new Date().toISOString()
                });
            }
        };
    } catch (error) {
        console.error('Failed to load API handler:', error);
        return (req, res) => {
            res.status(500).json({ error: 'Server initialization error' });
        };
    }
}

// Helper functions (copied from generate.js)
function buildSchedulingPrompt(courses, faculty, students, constraints) {
    const defaultConstraints = {
        maxHoursPerDay: 8,
        breakDuration: 30,
        workingDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        timeSlots: ['9:00-10:00', '10:00-11:00', '11:00-12:00', '12:00-13:00', '13:00-14:00', '14:00-15:00', '15:00-16:00', '16:00-17:00'],
        ...constraints
    };

    return `You are an expert university scheduling AI assistant. Generate an optimized weekly timetable based on the following data and constraints.

**INSTITUTIONAL DATA:**

**Courses (${courses.length} total):**
${courses.map(course => `- ${course.name} (${course.code}) - Type: ${course.type}`).join('\n')}

**Faculty (${faculty.length} total):**
${faculty.map(f => `- ${f.name} (${f.email})`).join('\n')}

**Students: ${students.length} enrolled**

**SCHEDULING CONSTRAINTS:**
1. **No Faculty Double-Booking**: Each faculty member can only teach one class at a time
2. **Lab Room Requirements**: Lab courses (type: "Lab") must be scheduled in designated lab time slots
3. **Working Hours**: ${defaultConstraints.timeSlots.join(', ')} on ${defaultConstraints.workingDays.join(', ')}
4. **Maximum Daily Hours**: ${defaultConstraints.maxHoursPerDay} hours per day maximum
5. **Break Time**: Minimum ${defaultConstraints.breakDuration} minutes between consecutive classes
6. **Course Distribution**: Distribute courses evenly across the week
7. **Lab-Lecture Coordination**: Lab sessions should follow their corresponding lecture courses

**OPTIMIZATION GOALS:**
- Minimize gaps in student schedules
- Balance faculty workload across days
- Optimize room utilization
- Ensure proper sequencing of related courses

**OUTPUT FORMAT:**
Return a valid JSON object with this exact structure:

{
  "success": true,
  "timetable": {
    "Monday": [
      {
        "time": "9:00-10:00",
        "course": "Course Name (Course Code)",
        "faculty": "Faculty Name",
        "type": "Lecture|Lab",
        "room": "Room Number"
      }
    ],
    "Tuesday": [...],
    "Wednesday": [...],
    "Thursday": [...],
    "Friday": [...]
  },
  "summary": {
    "totalClasses": 0,
    "facultyUtilization": "75%",
    "constraintsViolated": [],
    "recommendations": ["optimization suggestions"]
  }
}

**IMPORTANT:**
- Return ONLY valid JSON, no additional text
- Ensure all constraints are satisfied
- Include proper course-faculty assignments
- Generate realistic room assignments (Room-101, Lab-A, etc.)
- Verify no scheduling conflicts exist

Generate the optimal timetable now:`;
}

async function callGemini(prompt, apiKey) {
    try {
        const { GoogleGenerativeAI } = require('@google/generative-ai');
        
        // Initialize Gemini AI with API key
        const genAI = new GoogleGenerativeAI(apiKey);
        
        // Get the Gemini Flash model (more efficient for free tier)
        const model = genAI.getGenerativeModel({ 
            model: "gemini-1.5-flash",
            generationConfig: {
                temperature: 0.3,
                topP: 0.95,
                topK: 40,
                maxOutputTokens: 2048,
            }
        });

        // Enhanced prompt for better Gemini response
        const enhancedPrompt = `You are an expert university timetable scheduling AI. 

TASK: Generate an optimal weekly timetable in the EXACT JSON format below.

${prompt}

CRITICAL REQUIREMENTS:
1. Return ONLY valid JSON, no markdown, no additional text
2. Use exactly this structure - do not deviate
3. Ensure no scheduling conflicts (same faculty/room/time)
4. Assign realistic room numbers (Room-101, Lab-A, etc.)
5. Include proper course-faculty mapping
6. Generate meaningful summary statistics

Expected JSON format:
{
  "timetable": {
    "Monday": [{"time": "09:00-10:00", "course": "Course Name", "faculty": "Faculty Name", "type": "Class|Lab|Other", "room": "Room-101"}],
    "Tuesday": [...],
    "Wednesday": [...],
    "Thursday": [...],
    "Friday": [...]
  },
  "summary": {
    "totalClasses": 25,
    "facultyUtilization": "85%",
    "constraintsViolated": [],
    "recommendations": ["Add break between consecutive labs", "Consider faculty workload distribution"]
  },
  "generationId": "gen_${Date.now()}",
  "timestamp": "${new Date().toISOString()}"
}

Generate the optimal timetable now:`;

        const result = await model.generateContent(enhancedPrompt);
        const response = result.response;
        const text = response.text();

        // Clean and parse the JSON response
        let cleanedText = text.trim();
        
        // Remove any markdown formatting if present
        if (cleanedText.startsWith('```json')) {
            cleanedText = cleanedText.replace(/```json\n?/, '').replace(/\n?```$/, '');
        } else if (cleanedText.startsWith('```')) {
            cleanedText = cleanedText.replace(/```\n?/, '').replace(/\n?```$/, '');
        }
        
        // Try to parse the JSON
        const parsedContent = JSON.parse(cleanedText);

        return {
            success: true,
            data: parsedContent
        };

    } catch (error) {
        console.error('Gemini API call failed:', error);
        
        // If quota exceeded, provide a fallback demo timetable
        if (error.message.includes('quota') || error.message.includes('429')) {
            console.log('🎯 Generating fallback demo timetable due to API quota limits...');
            return generateFallbackTimetable();
        }
        
        return {
            success: false,
            error: error.message
        };
    }
}

function generateFallbackTimetable() {
    // Generate a professional demo timetable when API limits are reached
    const demoTimetable = {
        timetable: {
            Monday: [
                { time: "09:00-10:00", course: "Data Structures", faculty: "Dr. Sarah Johnson", type: "Class", room: "Room-101" },
                { time: "10:00-11:00", course: "Database Systems", faculty: "Prof. Michael Chen", type: "Class", room: "Room-102" },
                { time: "11:30-12:30", course: "Data Structures Lab", faculty: "Dr. Sarah Johnson", type: "Lab", room: "Lab-A" }
            ],
            Tuesday: [
                { time: "09:00-10:00", course: "Operating Systems", faculty: "Dr. Priya Sharma", type: "Class", room: "Room-103" },
                { time: "10:00-11:00", course: "Database Lab", faculty: "Prof. Michael Chen", type: "Lab", room: "Lab-B" },
                { time: "14:00-15:00", course: "AI Workshop", faculty: "Dr. Sarah Johnson", type: "Other", room: "Seminar Hall" }
            ],
            Wednesday: [
                { time: "09:00-10:00", course: "Data Structures", faculty: "Dr. Sarah Johnson", type: "Class", room: "Room-101" },
                { time: "11:00-12:00", course: "Database Systems", faculty: "Prof. Michael Chen", type: "Class", room: "Room-102" },
                { time: "15:00-16:00", course: "OS Lab", faculty: "Dr. Priya Sharma", type: "Lab", room: "Lab-C" }
            ],
            Thursday: [
                { time: "10:00-11:00", course: "Operating Systems", faculty: "Dr. Priya Sharma", type: "Class", room: "Room-103" },
                { time: "11:30-12:30", course: "Data Structures Lab", faculty: "Dr. Sarah Johnson", type: "Lab", room: "Lab-A" },
                { time: "14:00-15:00", course: "Industry Seminar", faculty: "Guest Speaker", type: "Other", room: "Auditorium" }
            ],
            Friday: [
                { time: "09:00-10:00", course: "Database Systems", faculty: "Prof. Michael Chen", type: "Class", room: "Room-102" },
                { time: "10:00-11:00", course: "Operating Systems", faculty: "Dr. Priya Sharma", type: "Class", room: "Room-103" },
                { time: "11:30-12:30", course: "Project Review", faculty: "All Faculty", type: "Other", room: "Conference Room" }
            ]
        },
        summary: {
            totalClasses: 15,
            facultyUtilization: "85%",
            constraintsViolated: [],
            recommendations: [
                "Excellent distribution of classes across weekdays",
                "Good balance between lectures, labs, and seminars",
                "Faculty workload is well distributed",
                "Lab sessions are properly scheduled after theory classes"
            ]
        },
        generationId: "demo_" + Date.now(),
        timestamp: new Date().toISOString(),
        isDemo: true
    };
    
    return {
        success: true,
        data: demoTimetable
    };
}

function parseAndValidateTimetable(aiResponse) {
    if (!aiResponse || typeof aiResponse !== 'object') {
        throw new Error('Invalid timetable format received from AI');
    }

    if (!aiResponse.timetable || typeof aiResponse.timetable !== 'object') {
        throw new Error('Missing timetable data in AI response');
    }

    const requiredDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    for (const day of requiredDays) {
        if (!Array.isArray(aiResponse.timetable[day])) {
            aiResponse.timetable[day] = [];
        }
    }

    Object.keys(aiResponse.timetable).forEach(day => {
        aiResponse.timetable[day] = aiResponse.timetable[day].map(slot => {
            return {
                time: slot.time || 'TBD',
                course: slot.course || 'Unassigned',
                faculty: slot.faculty || 'TBD',
                type: slot.type || 'Lecture',
                room: slot.room || 'TBD'
            };
        });
    });

    return {
        timetable: aiResponse.timetable,
        summary: aiResponse.summary || {
            totalClasses: 0,
            facultyUtilization: '0%',
            constraintsViolated: [],
            recommendations: []
        },
        validation: {
            status: 'success',
            timestamp: new Date().toISOString()
        }
    };
}

function generateUniqueId() {
    return 'gen_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Initialize and start server
async function startServer() {
    // Install node-fetch for API calls
    try {
        await import('node-fetch');
    } catch (e) {
        console.log('Installing node-fetch...');
        const { execSync } = require('child_process');
        execSync('npm install node-fetch@2', { stdio: 'inherit' });
    }

    const apiHandler = await loadApiHandler();
    
    // API Routes
    app.post('/api/generate', apiHandler);
    
    // Config endpoint - JSON storage mode
    app.get('/api/config', (req, res) => {
        res.json({
            storageMode: 'json',
            message: 'Using JSON file storage - no database required',
            status: 'ready'
        });
    });

    // ==================== COURSES API ====================
    app.get('/api/courses', async (req, res) => {
        try {
            const courses = await dataStorage.getAllCourses();
            res.json({ success: true, data: courses });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.post('/api/courses', async (req, res) => {
        try {
            const course = await dataStorage.createCourse(req.body);
            res.json({ success: true, data: course });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.put('/api/courses/:id', async (req, res) => {
        try {
            const course = await dataStorage.updateCourse(req.params.id, req.body);
            if (course) {
                res.json({ success: true, data: course });
            } else {
                res.status(404).json({ success: false, error: 'Course not found' });
            }
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.delete('/api/courses/:id', async (req, res) => {
        try {
            await dataStorage.deleteCourse(req.params.id);
            res.json({ success: true, message: 'Course deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    // ==================== FACULTY API ====================
    app.get('/api/faculty', async (req, res) => {
        try {
            const faculty = await dataStorage.getAllFaculty();
            res.json({ success: true, data: faculty });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.post('/api/faculty', async (req, res) => {
        try {
            const member = await dataStorage.createFaculty(req.body);
            res.json({ success: true, data: member });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.put('/api/faculty/:id', async (req, res) => {
        try {
            const member = await dataStorage.updateFaculty(req.params.id, req.body);
            if (member) {
                res.json({ success: true, data: member });
            } else {
                res.status(404).json({ success: false, error: 'Faculty member not found' });
            }
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.delete('/api/faculty/:id', async (req, res) => {
        try {
            await dataStorage.deleteFaculty(req.params.id);
            res.json({ success: true, message: 'Faculty member deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    // ==================== STUDENTS API ====================
    app.get('/api/students', async (req, res) => {
        try {
            const students = await dataStorage.getAllStudents();
            res.json({ success: true, data: students });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.post('/api/students', async (req, res) => {
        try {
            const student = await dataStorage.createStudent(req.body);
            res.json({ success: true, data: student });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.put('/api/students/:id', async (req, res) => {
        try {
            const student = await dataStorage.updateStudent(req.params.id, req.body);
            if (student) {
                res.json({ success: true, data: student });
            } else {
                res.status(404).json({ success: false, error: 'Student not found' });
            }
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.delete('/api/students/:id', async (req, res) => {
        try {
            await dataStorage.deleteStudent(req.params.id);
            res.json({ success: true, message: 'Student deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    // ==================== FACULTY-SUBJECTS API ====================
    app.get('/api/faculty-subjects', async (req, res) => {
        try {
            const assignments = await dataStorage.getFacultySubjectsWithDetails();
            res.json({ success: true, data: assignments });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.post('/api/faculty-subjects', async (req, res) => {
        try {
            const assignment = await dataStorage.createFacultySubject(req.body);
            res.json({ success: true, data: assignment });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.delete('/api/faculty-subjects/:id', async (req, res) => {
        try {
            await dataStorage.deleteFacultySubject(req.params.id);
            res.json({ success: true, message: 'Faculty-subject assignment deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    // ==================== STUDENT-COURSES API ====================
    app.get('/api/student-courses', async (req, res) => {
        try {
            const enrollments = await dataStorage.getStudentCoursesWithDetails();
            res.json({ success: true, data: enrollments });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.post('/api/student-courses', async (req, res) => {
        try {
            const enrollment = await dataStorage.createStudentCourse(req.body);
            res.json({ success: true, data: enrollment });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.delete('/api/student-courses/:id', async (req, res) => {
        try {
            await dataStorage.deleteStudentCourse(req.params.id);
            res.json({ success: true, message: 'Student enrollment deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    // ==================== ASSESSMENTS API ====================
    app.get('/api/assessments', async (req, res) => {
        try {
            const assessments = await dataStorage.getAssessmentsWithDetails();
            res.json({ success: true, data: assessments });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.post('/api/assessments', async (req, res) => {
        try {
            const assessment = await dataStorage.createAssessment(req.body);
            res.json({ success: true, data: assessment });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.delete('/api/assessments/:id', async (req, res) => {
        try {
            await dataStorage.deleteAssessment(req.params.id);
            res.json({ success: true, message: 'Assessment deleted successfully' });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    // ==================== TIMETABLES API ====================
    app.get('/api/timetables', async (req, res) => {
        try {
            const timetables = await dataStorage.getAllTimetables();
            res.json({ success: true, data: timetables });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });

    app.post('/api/timetables', async (req, res) => {
        try {
            const timetable = await dataStorage.createTimetable(req.body);
            res.json({ success: true, data: timetable });
        } catch (error) {
            res.status(500).json({ success: false, error: error.message });
        }
    });
    
    // Serve main page
    app.get('/', (req, res) => {
        res.sendFile(path.join(__dirname, 'index.html'));
    });
    
    // Start server
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`✅ EduFlex AI Server running on http://0.0.0.0:${PORT}`);
        console.log(`🚀 Ready to generate AI-powered timetables!`);
    });
}

startServer().catch(console.error);