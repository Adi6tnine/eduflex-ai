/**
 * EduFlex AI - Secure Backend AI Engine
 * Serverless function for intelligent timetable generation using OpenAI GPT-4
 * 
 * This function handles POST requests to generate optimized university timetables
 * using AI algorithms that consider faculty availability, course requirements,
 * and institutional constraints.
 */

/**
 * Main handler function for the serverless API endpoint
 * @param {Object} req - HTTP request object
 * @param {Object} res - HTTP response object
 */
export default async function handler(req, res) {
  try {
    // Step 1: Validate HTTP method - only accept POST requests
    if (req.method !== 'POST') {
      return res.status(405).json({ 
        error: 'Method not allowed. Only POST requests are accepted.',
        allowedMethods: ['POST']
      });
    }

    // Step 2: Parse and validate request body data
    const { courses, faculty, students, constraints = {} } = req.body;
    
    // Validate required data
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

    // Step 3: Securely retrieve OpenAI API key from environment variables
    const openaiApiKey = process.env.OPENAI_API_KEY;
    
    if (!openaiApiKey) {
      console.error('OpenAI API key not found in environment variables');
      return res.status(500).json({ 
        error: 'Server configuration error: Missing API credentials' 
      });
    }

    // Step 4: Build detailed GPT-4 prompt for university scheduling
    const prompt = buildSchedulingPrompt(courses, faculty, students, constraints);

    // Step 5: Call OpenAI API with structured request
    const openaiResponse = await callOpenAI(prompt, openaiApiKey);
    
    if (!openaiResponse.success) {
      throw new Error(openaiResponse.error);
    }

    // Step 6: Parse and validate the AI-generated timetable
    const generatedTimetable = parseAndValidateTimetable(openaiResponse.data);
    
    // Step 7: Return successful response with generated timetable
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
    // Step 8: Handle any errors securely without exposing sensitive information
    console.error('Timetable generation error:', error);
    
    return res.status(500).json({
      error: error.message || 'Internal server error during timetable generation',
      timestamp: new Date().toISOString()
    });
  }
}

/**
 * Builds a comprehensive prompt for GPT-4 to generate university timetables
 * @param {Array} courses - List of courses with name, code, type
 * @param {Array} faculty - List of faculty members with name, email
 * @param {Array} students - List of students with name, student_id
 * @param {Object} constraints - Additional scheduling constraints
 * @returns {string} Formatted prompt for OpenAI API
 */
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
${faculty.map(faculty => `- ${faculty.name} (${faculty.email})`).join('\n')}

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
    "totalClasses": number,
    "facultyUtilization": "percentage",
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

/**
 * Makes secure API call to OpenAI GPT-4
 * @param {string} prompt - The scheduling prompt
 * @param {string} apiKey - OpenAI API key
 * @returns {Object} Response object with success status and data
 */
async function callOpenAI(prompt, apiKey) {
  try {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'gpt-4',
        messages: [
          {
            role: 'system',
            content: 'You are a university scheduling expert. Generate optimal timetables in valid JSON format only.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        max_tokens: 2000,
        temperature: 0.3, // Lower temperature for more consistent scheduling
        response_format: { type: "json_object" }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(`OpenAI API error: ${errorData.error?.message || 'Unknown error'}`);
    }

    const data = await response.json();
    
    if (!data.choices || !data.choices[0] || !data.choices[0].message) {
      throw new Error('Invalid response format from OpenAI API');
    }

    const content = data.choices[0].message.content;
    const parsedContent = JSON.parse(content);

    return {
      success: true,
      data: parsedContent
    };

  } catch (error) {
    console.error('OpenAI API call failed:', error);
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Validates and processes the AI-generated timetable
 * @param {Object} aiResponse - Raw response from OpenAI
 * @returns {Object} Validated and processed timetable
 */
function parseAndValidateTimetable(aiResponse) {
  // Validate response structure
  if (!aiResponse || typeof aiResponse !== 'object') {
    throw new Error('Invalid timetable format received from AI');
  }

  if (!aiResponse.timetable || typeof aiResponse.timetable !== 'object') {
    throw new Error('Missing timetable data in AI response');
  }

  // Validate required days
  const requiredDays = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  for (const day of requiredDays) {
    if (!Array.isArray(aiResponse.timetable[day])) {
      aiResponse.timetable[day] = [];
    }
  }

  // Additional validation for each time slot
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

/**
 * Generates a unique identifier for the timetable generation session
 * @returns {string} Unique ID
 */
function generateUniqueId() {
  return 'gen_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}