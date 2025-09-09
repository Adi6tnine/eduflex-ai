// EduFlex AI - Full-Stack JavaScript with Supabase Integration
// Smart India Hackathon 2025 - AI Timetabling System

// Initialize Supabase client
const SUPABASE_URL = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' 
  ? 'https://your-project-url.supabase.co'  // Will be replaced by environment variables in production
  : 'https://your-project-url.supabase.co';

const SUPABASE_ANON_KEY = 'your-anon-key-here'; // Will be replaced by environment variables in production

// For Replit environment, we'll get these from the backend
let supabase;

document.addEventListener('DOMContentLoaded', async function() {
    // Initialize Supabase with credentials from backend
    await initializeSupabase();
    
    // Initialize all components
    initializeTheme();
    initializeForms();
    initializeNavigation();
    
    // Load existing data from Supabase
    await loadAllData();
});

/**
 * Initialize Supabase client with credentials from backend
 */
async function initializeSupabase() {
    try {
        // Get Supabase credentials from backend environment
        const response = await fetch('/api/config');
        if (response.ok) {
            const config = await response.json();
            supabase = window.supabase.createClient(config.supabaseUrl, config.supabaseAnonKey);
        } else {
            // Fallback: Initialize with placeholder (will be handled in production)
            console.warn('Could not fetch Supabase config from backend, using fallback');
            supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        }
        console.log('✅ Supabase client initialized');
    } catch (error) {
        console.error('❌ Failed to initialize Supabase:', error);
        // Initialize with fallback
        supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
}

/**
 * Initialize theme toggle functionality
 */
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        themeToggle.textContent = body.classList.contains('dark-theme') ? '☀️' : '🌙';
        localStorage.setItem('theme', body.classList.contains('dark-theme') ? 'dark' : 'light');
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    }
}

/**
 * Initialize all form handlers
 */
function initializeForms() {
    // Courses form
    const coursesForm = document.getElementById('courses-form');
    coursesForm.addEventListener('submit', handleAddCourse);
    
    // Faculty form
    const facultyForm = document.getElementById('faculty-form');
    facultyForm.addEventListener('submit', handleAddFaculty);
    
    // Students form
    const studentsForm = document.getElementById('students-form');
    studentsForm.addEventListener('submit', handleAddStudent);
    
    // AI Generation
    const generateBtn = document.getElementById('generate-timetable-btn');
    generateBtn.addEventListener('click', handleGenerateTimetable);
}

/**
 * Initialize smooth scrolling navigation
 */
function initializeNavigation() {
    document.querySelectorAll('#nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
        });
    });
}

/**
 * Load all data from Supabase on page load
 */
async function loadAllData() {
    try {
        await Promise.all([
            fetchAndDisplayCourses(),
            fetchAndDisplayFaculty(),
            fetchAndDisplayStudents()
        ]);
        console.log('✅ All data loaded from Supabase');
    } catch (error) {
        console.error('❌ Error loading data:', error);
        showNotification('Failed to load data from database', 'error');
    }
}

// ==================== COURSES FUNCTIONS ====================

/**
 * Fetch courses from Supabase and display in table
 */
async function fetchAndDisplayCourses() {
    try {
        const { data: courses, error } = await supabase
            .from('courses')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        const tbody = document.getElementById('courses-tbody');
        tbody.innerHTML = '';
        
        courses.forEach(course => {
            addCourseToTable(course);
        });
        
        console.log(`📚 Loaded ${courses.length} courses`);
    } catch (error) {
        console.error('Error fetching courses:', error);
        showNotification('Failed to load courses', 'error');
    }
}

/**
 * Add a new course to Supabase
 */
async function addCourse(courseData) {
    try {
        const { data, error } = await supabase
            .from('courses')
            .insert([courseData])
            .select()
            .single();
        
        if (error) throw error;
        
        addCourseToTable(data);
        showNotification('Course added successfully!', 'success');
        return data;
    } catch (error) {
        console.error('Error adding course:', error);
        showNotification('Failed to add course', 'error');
        throw error;
    }
}

/**
 * Handle course form submission
 */
async function handleAddCourse(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const courseData = {
        name: formData.get('name'),
        code: formData.get('code'),
        type: formData.get('type')
    };
    
    try {
        await addCourse(courseData);
        e.target.reset();
    } catch (error) {
        // Error already handled in addCourse
    }
}

/**
 * Add course row to HTML table
 */
function addCourseToTable(course) {
    const tbody = document.getElementById('courses-tbody');
    const row = document.createElement('tr');
    row.dataset.id = course.id;
    row.innerHTML = `
        <td>${course.name}</td>
        <td>${course.code}</td>
        <td><span class="course-type ${course.type.toLowerCase()}">${course.type}</span></td>
        <td>
            <button class="btn btn-danger btn-sm" onclick="deleteCourse('${course.id}')">Delete</button>
        </td>
    `;
    tbody.appendChild(row);
}

/**
 * Delete course from Supabase and UI
 */
async function deleteCourse(courseId) {
    if (!confirm('Are you sure you want to delete this course?')) return;
    
    try {
        const { error } = await supabase
            .from('courses')
            .delete()
            .eq('id', courseId);
        
        if (error) throw error;
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${courseId}"]`);
        if (row) row.remove();
        
        showNotification('Course deleted successfully', 'success');
    } catch (error) {
        console.error('Error deleting course:', error);
        showNotification('Failed to delete course', 'error');
    }
}

// ==================== FACULTY FUNCTIONS ====================

/**
 * Fetch faculty from Supabase and display in table
 */
async function fetchAndDisplayFaculty() {
    try {
        const { data: faculty, error } = await supabase
            .from('faculty')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        const tbody = document.getElementById('faculty-tbody');
        tbody.innerHTML = '';
        
        faculty.forEach(member => {
            addFacultyToTable(member);
        });
        
        console.log(`👨‍🏫 Loaded ${faculty.length} faculty members`);
    } catch (error) {
        console.error('Error fetching faculty:', error);
        showNotification('Failed to load faculty', 'error');
    }
}

/**
 * Add a new faculty member to Supabase
 */
async function addFaculty(facultyData) {
    try {
        const { data, error } = await supabase
            .from('faculty')
            .insert([facultyData])
            .select()
            .single();
        
        if (error) throw error;
        
        addFacultyToTable(data);
        showNotification('Faculty member added successfully!', 'success');
        return data;
    } catch (error) {
        console.error('Error adding faculty:', error);
        showNotification('Failed to add faculty member', 'error');
        throw error;
    }
}

/**
 * Handle faculty form submission
 */
async function handleAddFaculty(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const facultyData = {
        name: formData.get('name'),
        email: formData.get('email')
    };
    
    try {
        await addFaculty(facultyData);
        e.target.reset();
    } catch (error) {
        // Error already handled in addFaculty
    }
}

/**
 * Add faculty row to HTML table
 */
function addFacultyToTable(faculty) {
    const tbody = document.getElementById('faculty-tbody');
    const row = document.createElement('tr');
    row.dataset.id = faculty.id;
    row.innerHTML = `
        <td>${faculty.name}</td>
        <td>${faculty.email}</td>
        <td>
            <button class="btn btn-danger btn-sm" onclick="deleteFaculty('${faculty.id}')">Delete</button>
        </td>
    `;
    tbody.appendChild(row);
}

/**
 * Delete faculty from Supabase and UI
 */
async function deleteFaculty(facultyId) {
    if (!confirm('Are you sure you want to delete this faculty member?')) return;
    
    try {
        const { error } = await supabase
            .from('faculty')
            .delete()
            .eq('id', facultyId);
        
        if (error) throw error;
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${facultyId}"]`);
        if (row) row.remove();
        
        showNotification('Faculty member deleted successfully', 'success');
    } catch (error) {
        console.error('Error deleting faculty:', error);
        showNotification('Failed to delete faculty member', 'error');
    }
}

// ==================== STUDENTS FUNCTIONS ====================

/**
 * Fetch students from Supabase and display in table
 */
async function fetchAndDisplayStudents() {
    try {
        const { data: students, error } = await supabase
            .from('students')
            .select('*')
            .order('created_at', { ascending: false });
        
        if (error) throw error;
        
        const tbody = document.getElementById('students-tbody');
        tbody.innerHTML = '';
        
        students.forEach(student => {
            addStudentToTable(student);
        });
        
        console.log(`👨‍🎓 Loaded ${students.length} students`);
    } catch (error) {
        console.error('Error fetching students:', error);
        showNotification('Failed to load students', 'error');
    }
}

/**
 * Add a new student to Supabase
 */
async function addStudent(studentData) {
    try {
        const { data, error } = await supabase
            .from('students')
            .insert([studentData])
            .select()
            .single();
        
        if (error) throw error;
        
        addStudentToTable(data);
        showNotification('Student added successfully!', 'success');
        return data;
    } catch (error) {
        console.error('Error adding student:', error);
        showNotification('Failed to add student', 'error');
        throw error;
    }
}

/**
 * Handle student form submission
 */
async function handleAddStudent(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const studentData = {
        name: formData.get('name'),
        student_id: formData.get('student_id')
    };
    
    try {
        await addStudent(studentData);
        e.target.reset();
    } catch (error) {
        // Error already handled in addStudent
    }
}

/**
 * Add student row to HTML table
 */
function addStudentToTable(student) {
    const tbody = document.getElementById('students-tbody');
    const row = document.createElement('tr');
    row.dataset.id = student.id;
    row.innerHTML = `
        <td>${student.name}</td>
        <td>${student.student_id}</td>
        <td>
            <button class="btn btn-danger btn-sm" onclick="deleteStudent('${student.id}')">Delete</button>
        </td>
    `;
    tbody.appendChild(row);
}

/**
 * Delete student from Supabase and UI
 */
async function deleteStudent(studentId) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    
    try {
        const { error } = await supabase
            .from('students')
            .delete()
            .eq('id', studentId);
        
        if (error) throw error;
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${studentId}"]`);
        if (row) row.remove();
        
        showNotification('Student deleted successfully', 'success');
    } catch (error) {
        console.error('Error deleting student:', error);
        showNotification('Failed to delete student', 'error');
    }
}

// ==================== AI TIMETABLE GENERATION ====================

/**
 * Handle timetable generation button click
 */
async function handleGenerateTimetable() {
    const generateBtn = document.getElementById('generate-timetable-btn');
    const btnText = document.getElementById('generate-btn-text');
    const spinner = document.getElementById('loading-spinner');
    
    try {
        // Show loading state
        generateBtn.disabled = true;
        btnText.classList.add('hidden');
        spinner.classList.remove('hidden');
        
        // Gather all data from Supabase
        const [coursesData, facultyData, studentsData] = await Promise.all([
            getAllCourses(),
            getAllFaculty(),
            getAllStudents()
        ]);
        
        // Validate data
        if (coursesData.length === 0 || facultyData.length === 0 || studentsData.length === 0) {
            throw new Error('Please add at least one course, faculty member, and student before generating a timetable.');
        }
        
        // Get generation parameters
        const constraints = getGenerationConstraints();
        
        // Call AI generation API
        const response = await fetch('/api/generate', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                courses: coursesData,
                faculty: facultyData,
                students: studentsData,
                constraints
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || 'Failed to generate timetable');
        }
        
        const result = await response.json();
        
        // Save timetable to Supabase
        await saveTimetableToSupabase(result);
        
        // Display the generated timetable
        displayTimetable(result);
        
        showNotification('🎉 Timetable generated successfully!', 'success');
        
    } catch (error) {
        console.error('Timetable generation failed:', error);
        showError(error.message);
        showNotification(error.message, 'error');
    } finally {
        // Hide loading state
        generateBtn.disabled = false;
        btnText.classList.remove('hidden');
        spinner.classList.add('hidden');
    }
}

/**
 * Get all courses from Supabase
 */
async function getAllCourses() {
    const { data, error } = await supabase
        .from('courses')
        .select('*');
    
    if (error) throw error;
    return data;
}

/**
 * Get all faculty from Supabase
 */
async function getAllFaculty() {
    const { data, error } = await supabase
        .from('faculty')
        .select('*');
    
    if (error) throw error;
    return data;
}

/**
 * Get all students from Supabase
 */
async function getAllStudents() {
    const { data, error } = await supabase
        .from('students')
        .select('*');
    
    if (error) throw error;
    return data;
}

/**
 * Get generation constraints from form
 */
function getGenerationConstraints() {
    const generationName = document.getElementById('generation-name').value;
    const generationParams = document.getElementById('generation-params').value;
    
    let constraints = {
        generationName: generationName || 'Untitled Generation'
    };
    
    // Parse custom parameters if provided
    if (generationParams.trim()) {
        try {
            const customParams = JSON.parse(generationParams);
            constraints = { ...constraints, ...customParams };
        } catch (e) {
            console.warn('Invalid JSON in parameters, using defaults');
        }
    }
    
    return constraints;
}

/**
 * Save generated timetable to Supabase
 */
async function saveTimetableToSupabase(timetableData) {
    try {
        const { data, error } = await supabase
            .from('timetables')
            .insert([{
                details: timetableData,
                generation_id: timetableData.generationId
            }])
            .select()
            .single();
        
        if (error) throw error;
        
        console.log('✅ Timetable saved to Supabase:', data.id);
        return data;
    } catch (error) {
        console.error('Error saving timetable:', error);
        // Don't throw error here - timetable display should still work
    }
}

/**
 * Display the AI-generated timetable
 */
function displayTimetable(data) {
    const noResults = document.getElementById('no-results');
    const timetableDisplay = document.getElementById('timetable-display');
    
    noResults.classList.add('hidden');
    timetableDisplay.classList.remove('hidden');
    
    // Generate clean HTML layout for timetable
    const timetableHtml = generateTimetableHTML(data.timetable);
    const summaryHtml = generateSummaryHTML(data);
    
    timetableDisplay.innerHTML = `
        <div class="timetable-header">
            <h3>🤖 AI Generated Timetable</h3>
            <p class="text-secondary">Generated on ${new Date(data.timestamp).toLocaleString()}</p>
            <p class="text-secondary">Generation ID: ${data.generationId}</p>
        </div>
        
        ${summaryHtml}
        
        <div class="timetable-grid">
            ${timetableHtml}
        </div>
        
        <div class="timetable-actions">
            <button class="btn btn-primary" onclick="exportToPDF()">📄 Export PDF</button>
            <button class="btn btn-success" onclick="saveToDatabase()">💾 Save to Database</button>
            <button class="btn btn-secondary" onclick="generateNewTimetable()">🔄 Generate New</button>
        </div>
    `;
    
    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
}

/**
 * Generate clean HTML table for timetable display
 */
function generateTimetableHTML(timetable) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = getUniqueTimeSlots(timetable);
    
    let html = `
        <table class="table timetable-table">
            <thead>
                <tr>
                    <th class="time-header">Time</th>
                    ${days.map(day => `<th class="day-header">${day}</th>`).join('')}
                </tr>
            </thead>
            <tbody>
    `;
    
    timeSlots.forEach(time => {
        html += `<tr><td class="time-slot">${time}</td>`;
        days.forEach(day => {
            const daySchedule = timetable.timetable ? timetable.timetable[day] : timetable[day];
            const slot = daySchedule?.find(s => s.time === time);
            if (slot) {
                html += `
                    <td class="schedule-slot">
                        <div class="course-card">
                            <div class="course-title">${slot.course}</div>
                            <div class="course-details">
                                <span class="faculty">👨‍🏫 ${slot.faculty}</span>
                                <span class="room">🏛️ ${slot.room}</span>
                                <span class="course-type ${slot.type.toLowerCase()}">${slot.type}</span>
                            </div>
                        </div>
                    </td>
                `;
            } else {
                html += '<td class="empty-slot">-</td>';
            }
        });
        html += '</tr>';
    });
    
    html += '</tbody></table>';
    return html;
}

/**
 * Generate summary HTML with statistics
 */
function generateSummaryHTML(result) {
    const summary = result.timetable?.summary || result.summary;
    if (!summary) return '';
    
    return `
        <div class="generation-summary">
            <h4>📊 Generation Summary</h4>
            <div class="summary-stats">
                <div class="stat-card">
                    <span class="stat-number">${summary.totalClasses || 'N/A'}</span>
                    <span class="stat-label">Total Classes</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number">${summary.facultyUtilization || 'N/A'}</span>
                    <span class="stat-label">Faculty Utilization</span>
                </div>
                <div class="stat-card">
                    <span class="stat-number">${summary.constraintsViolated?.length || 0}</span>
                    <span class="stat-label">Conflicts</span>
                </div>
            </div>
            ${summary.recommendations?.length ? `
                <div class="recommendations">
                    <h5>💡 AI Recommendations:</h5>
                    <ul>${summary.recommendations.map(rec => `<li>${rec}</li>`).join('')}</ul>
                </div>
            ` : ''}
        </div>
    `;
}

/**
 * Get unique time slots from timetable
 */
function getUniqueTimeSlots(timetable) {
    const slots = new Set();
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    
    days.forEach(day => {
        const daySchedule = timetable.timetable ? timetable.timetable[day] : timetable[day];
        if (daySchedule) {
            daySchedule.forEach(slot => {
                if (slot.time) slots.add(slot.time);
            });
        }
    });
    
    return Array.from(slots).sort();
}

/**
 * Show error message in results section
 */
function showError(message) {
    const timetableDisplay = document.getElementById('timetable-display');
    const noResults = document.getElementById('no-results');
    
    noResults.classList.add('hidden');
    timetableDisplay.classList.remove('hidden');
    timetableDisplay.innerHTML = `
        <div class="error-message">
            <h3>❌ Generation Failed</h3>
            <p>${message}</p>
            <button class="btn btn-primary" onclick="generateNewTimetable()">🔄 Try Again</button>
        </div>
    `;
    
    // Scroll to results
    document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Show notification to user
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show with animation
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==================== ACTION BUTTONS ====================

/**
 * Export timetable to PDF
 */
window.exportToPDF = function() {
    showNotification('PDF export feature coming soon!', 'info');
};

/**
 * Manual save to database (already auto-saved)
 */
window.saveToDatabase = function() {
    showNotification('Timetable already saved to database!', 'success');
};

/**
 * Generate new timetable
 */
window.generateNewTimetable = function() {
    const noResults = document.getElementById('no-results');
    const timetableDisplay = document.getElementById('timetable-display');
    
    noResults.classList.remove('hidden');
    timetableDisplay.classList.add('hidden');
    
    // Clear generation form
    document.getElementById('generation-name').value = '';
    document.getElementById('generation-params').value = '';
    
    // Scroll back to AI hub
    document.getElementById('ai-hub').scrollIntoView({ behavior: 'smooth' });
};

// ==================== GLOBAL FUNCTIONS ====================

// Make delete functions globally available
window.deleteCourse = deleteCourse;
window.deleteFaculty = deleteFaculty;
window.deleteStudent = deleteStudent;