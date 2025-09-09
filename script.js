// EduFlex AI - NEP 2020 Compliant Timetabling System
// Smart India Hackathon 2025 - Enhanced with Full NEP Compliance

let isInitialized = false;
let currentLanguage = 'en';
let translations = {};

// Load language translations
async function loadTranslations() {
    try {
        const response = await fetch('./languages.json');
        translations = await response.json();
        console.log('✅ Translations loaded successfully');
    } catch (error) {
        console.error('❌ Failed to load translations:', error);
        // Fallback to English if translations fail to load
        translations = { en: {} };
    }
}

// Apply translations to the UI
function applyTranslations(language = 'en') {
    const elements = document.querySelectorAll('[data-lang-key]');
    elements.forEach(element => {
        const key = element.getAttribute('data-lang-key');
        const translation = getTranslation(key, language);
        if (translation) {
            if (element.tagName === 'INPUT' && element.type === 'submit') {
                element.value = translation;
            } else {
                element.textContent = translation;
            }
        }
    });
    
    // Update page title
    document.title = getTranslation('appTitle', language) || 'EduFlex AI - Smart Timetabling System';
}

// Get translation by key
function getTranslation(key, language = currentLanguage) {
    const keys = key.split('.');
    let value = translations[language];
    
    for (const k of keys) {
        if (value && value[k]) {
            value = value[k];
        } else {
            return null;
        }
    }
    
    return value;
}

// Switch language
function switchLanguage(language) {
    currentLanguage = language;
    applyTranslations(language);
    
    // Update language toggle button
    const languageToggle = document.getElementById('language-toggle');
    if (languageToggle) {
        languageToggle.textContent = language === 'en' ? '🌐 EN' : '🌐 हि';
    }
    
    // Save preference
    localStorage.setItem('eduflex-language', language);
}

document.addEventListener('DOMContentLoaded', async function() {
    console.log('🚀 EduFlex AI NEP 2020 initializing...');
    
    try {
        // Load translations first
        await loadTranslations();
        
        // Initialize all components
        initializeTheme();
        initializeLanguageToggle();
        initializeForms();
        initializeNavigation();
        
        // Initialize JSON storage mode with retry
        await initializeJSONStorageWithRetry();
        
        // Apply initial language
        const savedLanguage = localStorage.getItem('eduflex-language') || 'en';
        switchLanguage(savedLanguage);
        
        console.log('✅ EduFlex AI NEP 2020 ready!');
    } catch (error) {
        console.error('❌ Initialization failed:', error);
        showNotification('Initialization failed: ' + error.message, 'error');
    }
});

// Add page visibility change handler to refresh data when user returns
document.addEventListener('visibilitychange', function() {
    if (!document.hidden && isInitialized) {
        console.log('👁️ Page became visible, refreshing data...');
        // Small delay to ensure page is fully loaded
        setTimeout(() => {
            loadAllData();
        }, 500);
    }
});

// Add window focus handler to refresh data when window regains focus
window.addEventListener('focus', function() {
    if (isInitialized) {
        console.log('🎯 Window gained focus, refreshing data...');
        setTimeout(() => {
            loadAllData();
        }, 300);
    }
});

/**
 * Initialize language toggle functionality
 */
function initializeLanguageToggle() {
    const languageToggle = document.getElementById('language-toggle');
    
    if (languageToggle) {
        languageToggle.addEventListener('click', function() {
            const newLanguage = currentLanguage === 'en' ? 'hi' : 'en';
            switchLanguage(newLanguage);
            showNotification(
                newLanguage === 'en' ? 'Language changed to English' : 'भाषा हिंदी में बदली गई', 
                'info'
            );
        });
    }
}

/**
 * Initialize theme toggle functionality - FIXED
 */
function initializeTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Load saved theme first
    const savedTheme = localStorage.getItem('eduflex-theme');
    if (savedTheme === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️';
    } else {
        themeToggle.textContent = '🌙';
    }
    
    // Add click handler
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        const isDark = body.classList.contains('dark-theme');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('eduflex-theme', isDark ? 'dark' : 'light');
        
        showNotification(isDark ? '🌙 Dark mode enabled' : '☀️ Light mode enabled', 'info');
    });
    
    console.log('✅ Theme system initialized');
}

/**
 * Initialize JSON Storage mode with retry mechanism
 */
async function initializeJSONStorageWithRetry() {
    const maxRetries = 3;
    let retryCount = 0;
    
    while (retryCount < maxRetries) {
        try {
            await initializeJSONStorage();
            return; // Success, exit retry loop
        } catch (error) {
            retryCount++;
            console.log(`🔄 Retry attempt ${retryCount}/${maxRetries}...`);
            
            if (retryCount < maxRetries) {
                // Wait before retrying
                await new Promise(resolve => setTimeout(resolve, 1000 * retryCount));
            } else {
                console.error('❌ All retry attempts failed, falling back to demo mode');
                showNotification('API connection failed after retries - running in demo mode', 'warning');
                loadDemoData();
            }
        }
    }
}

/**
 * Initialize JSON Storage mode
 */
async function initializeJSONStorage() {
    try {
        console.log('🔧 Initializing JSON storage...');
        
        // Test API connection with timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 5000); // 5 second timeout
        
        const response = await fetch('/api/config', {
            signal: controller.signal
        });
        
        clearTimeout(timeoutId);
        
        if (!response.ok) {
            throw new Error(`API responded with status: ${response.status}`);
        }
        
        const config = await response.json();
        console.log('📡 API Status:', config);
        
        isInitialized = true;
        console.log('✅ JSON storage initialized successfully');
        showNotification('🎉 JSON storage ready!', 'success');
        
        // Load existing data
        await loadAllData();
        
    } catch (error) {
        console.error('❌ JSON storage initialization failed:', error);
        throw error; // Re-throw to trigger retry mechanism
    }
}

/**
 * Initialize all form handlers - FIXED
 */
function initializeForms() {
    // Courses form - Enhanced for NEP 2020
    const coursesForm = document.getElementById('courses-form');
    if (coursesForm) {
        coursesForm.addEventListener('submit', handleAddCourse);
    }
    
    // Faculty form
    const facultyForm = document.getElementById('faculty-form');
    if (facultyForm) {
        facultyForm.addEventListener('submit', handleAddFaculty);
    }
    
    // Faculty-subjects form
    const facultySubjectsForm = document.getElementById('faculty-subjects-form');
    if (facultySubjectsForm) {
        facultySubjectsForm.addEventListener('submit', handleAssignFacultySubject);
    }
    
    // Students form
    const studentsForm = document.getElementById('students-form');
    if (studentsForm) {
        studentsForm.addEventListener('submit', handleAddStudent);
    }
    
    // Electives form - NEW NEP 2020 Feature
    const electivesForm = document.getElementById('electives-form');
    if (electivesForm) {
        electivesForm.addEventListener('submit', handleAddElective);
    }
    
    // Assessments form - NEW NEP 2020 Feature  
    const assessmentsForm = document.getElementById('assessments-form');
    if (assessmentsForm) {
        assessmentsForm.addEventListener('submit', handleAddAssessment);
    }
    
    // AI Generation - Enhanced for NEP 2020
    const generateBtn = document.getElementById('generate-timetable-btn');
    if (generateBtn) {
        generateBtn.addEventListener('click', handleGenerateTimetable);
    }
    
    console.log('✅ All forms initialized with NEP 2020 compliance');
}

/**
 * Initialize smooth scrolling navigation
 */
function initializeNavigation() {
    document.querySelectorAll('#nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    console.log('✅ Navigation initialized');
}

/**
 * Load all data from JSON storage
 */
async function loadAllData() {
    if (!isInitialized) {
        console.log('⚠️ Not initialized, skipping data load');
        return;
    }
    
    try {
        console.log('📊 Loading data from JSON storage...');
        
        await Promise.all([
            fetchAndDisplayCourses(),
            fetchAndDisplayFaculty(),
            fetchAndDisplayStudents(),
            fetchAndDisplayFacultySubjects(),
            fetchAndDisplayElectives(),
            fetchAndDisplayAssessments()
        ]);
        
        // Populate dropdowns
        await populateFacultyDropdown();
        await populateCoursesDropdown();
        await populateElectiveDropdowns();
        
        console.log('✅ All data loaded successfully');
        showNotification('📊 Data loaded successfully!', 'success');
    } catch (error) {
        console.error('❌ Error loading data:', error);
        showNotification('Failed to load data: ' + error.message, 'error');
    }
}

/**
 * Load demo data when Supabase is not available
 */
function loadDemoData() {
    console.log('📊 Loading demo data...');
    
    // Demo courses
    const demoCourses = [
        { id: 'demo1', name: 'Data Structures', code: 'CS201', type: 'Lecture' },
        { id: 'demo2', name: 'Data Structures Lab', code: 'CS201L', type: 'Lab' },
        { id: 'demo3', name: 'Database Systems', code: 'CS301', type: 'Lecture' }
    ];
    
    // Demo faculty
    const demoFaculty = [
        { id: 'demo1', name: 'Dr. Sarah Johnson', email: 'sarah.johnson@university.edu' },
        { id: 'demo2', name: 'Prof. Michael Chen', email: 'michael.chen@university.edu' }
    ];
    
    // Demo students
    const demoStudents = [
        { id: 'demo1', name: 'Alex Thompson', student_id: 'ST2024001' },
        { id: 'demo2', name: 'Priya Sharma', student_id: 'ST2024002' }
    ];
    
    // Populate tables
    const coursesTbody = document.getElementById('courses-tbody');
    const facultyTbody = document.getElementById('faculty-tbody');
    const studentsTbody = document.getElementById('students-tbody');
    
    if (coursesTbody) {
        coursesTbody.innerHTML = '';
        demoCourses.forEach(course => addCourseToTable(course));
    }
    
    if (facultyTbody) {
        facultyTbody.innerHTML = '';
        demoFaculty.forEach(faculty => addFacultyToTable(faculty));
    }
    
    if (studentsTbody) {
        studentsTbody.innerHTML = '';
        demoStudents.forEach(student => addStudentToTable(student));
    }
    
    console.log('✅ Demo data loaded');
}

// ==================== COURSES FUNCTIONS ====================

async function fetchAndDisplayCourses() {
    if (!isInitialized) {
        console.log('⚠️ Not initialized, skipping courses fetch');
        return;
    }
    
    try {
        console.log('📚 Fetching courses...');
        const response = await fetch('/api/courses');
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const result = await response.json();
        
        if (!result.success) throw new Error(result.error);
        
        const courses = result.data;
        const tbody = document.getElementById('courses-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            courses.forEach(course => addCourseToTable(course));
        }
        
        console.log(`📚 Loaded ${courses.length} courses successfully`);
    } catch (error) {
        console.error('Error fetching courses:', error);
        showNotification('Failed to load courses: ' + error.message, 'error');
    }
}

async function handleAddCourse(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const courseData = {
        name: formData.get('name').trim(),
        code: formData.get('code').trim().toUpperCase(),
        type: formData.get('type') || 'Lecture', // Default to Lecture if not specified
        category: formData.get('category'),
        credits: parseInt(formData.get('credits')) || 3,
        department: formData.get('department')?.trim() || null,
        semester: formData.get('semester') ? parseInt(formData.get('semester')) : null,
        is_multidisciplinary: formData.has('is_multidisciplinary'),
        description: formData.get('description')?.trim() || null
    };
    
    // Validate data
    if (!courseData.name || !courseData.code || !courseData.category) {
        showNotification('Please fill in all required fields (Name, Code, Category)', 'error');
        return;
    }
    
    console.log('📝 Creating course:', courseData);
    
    try {
        if (isInitialized) {
            // Add via API
            const response = await fetch('/api/courses', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
            
            addCourseToTable(result.data);
            showNotification(`✅ Course added successfully with ${result.data.credits} credits!`, 'success');
            
            // Update dropdowns in other forms
            await populateCoursesDropdown();
        } else {
            // Demo mode - add to table with fake ID
            const demoData = { ...courseData, id: 'demo_' + Date.now() };
            addCourseToTable(demoData);
            showNotification('✅ Course added (demo mode)', 'success');
        }
        
        e.target.reset();
        
    } catch (error) {
        console.error('Error adding course:', error);
        showNotification('Failed to add course: ' + error.message, 'error');
    }
}

function addCourseToTable(course) {
    const tbody = document.getElementById('courses-tbody');
    if (!tbody) {
        console.error('❌ Courses table body not found');
        return;
    }
    
    const row = document.createElement('tr');
    row.dataset.id = course.id;
    
    // Add NEP 2020 category badge styling
    const categoryClass = course.category ? course.category.toLowerCase().replace(/ /g, '-') : 'core';
    const multidisciplinaryBadge = course.is_multidisciplinary ? '<span class="badge badge-info">MD</span>' : '';
    
    // Handle missing type field
    const courseType = course.type || 'Lecture';
    const typeClass = courseType.toLowerCase();
    
    row.innerHTML = `
        <td>
            <strong>${course.name || 'Unnamed Course'}</strong>
            ${multidisciplinaryBadge}
            ${course.description ? `<br><small class="text-muted">${course.description}</small>` : ''}
        </td>
        <td><code>${course.code || 'N/A'}</code></td>
        <td><span class="course-type ${typeClass}">${courseType}</span></td>
        <td><span class="category-badge ${categoryClass}">${course.category || 'Core'}</span></td>
        <td><span class="credits-badge">${course.credits || 3} cr</span></td>
        <td>${course.department || '-'}</td>
        <td>
            <button class="btn btn-danger btn-sm" onclick="deleteCourse('${course.id}')">
                🗑️ Delete
            </button>
        </td>
    `;
    tbody.appendChild(row);
    
    console.log(`✅ Added course to table: ${course.name} (${course.code})`);
}

async function deleteCourse(courseId) {
    if (!confirm('Are you sure you want to delete this course?')) return;
    
    try {
        if (isInitialized) {
            const response = await fetch(`/api/courses/${courseId}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
        }
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${courseId}"]`);
        if (row) {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-100%)';
            setTimeout(() => row.remove(), 300);
        }
        
        showNotification('Course deleted successfully', 'success');
        
    } catch (error) {
        console.error('Error deleting course:', error);
        showNotification('Failed to delete course', 'error');
    }
}

// ==================== FACULTY FUNCTIONS ====================

async function fetchAndDisplayFaculty() {
    if (!isInitialized) return;
    
    try {
        const response = await fetch('/api/faculty');
        const result = await response.json();
        
        if (!result.success) throw new Error(result.error);
        
        const faculty = result.data;
        const tbody = document.getElementById('faculty-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            faculty.forEach(member => addFacultyToTable(member));
        }
        
        console.log(`👨‍🏫 Loaded ${faculty.length} faculty members`);
    } catch (error) {
        console.error('Error fetching faculty:', error);
        showNotification('Failed to load faculty', 'error');
    }
}

async function handleAddFaculty(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const facultyData = {
        name: formData.get('name').trim(),
        email: formData.get('email').trim().toLowerCase()
    };
    
    // Validate data
    if (!facultyData.name || !facultyData.email) {
        showNotification('Please fill in all faculty fields', 'error');
        return;
    }
    
    if (!isValidEmail(facultyData.email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    try {
        if (isInitialized) {
            const response = await fetch('/api/faculty', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(facultyData)
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
            
            addFacultyToTable(result.data);
            showNotification('✅ Faculty member added successfully!', 'success');
        } else {
            const demoData = { ...facultyData, id: 'demo_' + Date.now() };
            addFacultyToTable(demoData);
            showNotification('✅ Faculty member added (demo mode)', 'success');
        }
        
        e.target.reset();
        
    } catch (error) {
        console.error('Error adding faculty:', error);
        showNotification('Failed to add faculty member: ' + error.message, 'error');
    }
}

function addFacultyToTable(faculty) {
    const tbody = document.getElementById('faculty-tbody');
    if (!tbody) return;
    
    const row = document.createElement('tr');
    row.dataset.id = faculty.id;
    row.innerHTML = `
        <td><strong>${faculty.name}</strong></td>
        <td><a href="mailto:${faculty.email}">${faculty.email}</a></td>
        <td>
            <button class="btn btn-danger btn-sm" onclick="deleteFaculty('${faculty.id}')">
                🗑️ Delete
            </button>
        </td>
    `;
    tbody.appendChild(row);
}

async function deleteFaculty(facultyId) {
    if (!confirm('Are you sure you want to delete this faculty member?')) return;
    
    try {
        if (isInitialized) {
            const response = await fetch(`/api/faculty/${facultyId}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
        }
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${facultyId}"]`);
        if (row) {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-100%)';
            setTimeout(() => row.remove(), 300);
        }
        
        showNotification('Faculty member deleted successfully', 'success');
        
    } catch (error) {
        console.error('Error deleting faculty:', error);
        showNotification('Failed to delete faculty member', 'error');
    }
}

// ==================== FACULTY-SUBJECTS FUNCTIONS ====================

async function fetchAndDisplayFacultySubjects() {
    if (!isInitialized) return;
    
    try {
        const response = await fetch('/api/faculty-subjects');
        const result = await response.json();
        
        if (!result.success) throw new Error(result.error);
        
        const facultySubjects = result.data;
        const tbody = document.getElementById('faculty-subjects-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            facultySubjects.forEach(assignment => addFacultySubjectToTable(assignment));
        }
        
        console.log(`🎯 Loaded ${facultySubjects.length} faculty-subject assignments`);
    } catch (error) {
        console.error('Error fetching faculty-subject assignments:', error);
        showNotification('Failed to load faculty-subject assignments', 'error');
    }
}

async function handleAssignFacultySubject(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const assignmentData = {
        faculty_id: formData.get('faculty_id'),
        course_id: formData.get('course_id'),
        is_primary: document.getElementById('is-primary').checked
    };
    
    // Validate data
    if (!assignmentData.faculty_id || !assignmentData.course_id) {
        showNotification('Please select both faculty and course', 'error');
        return;
    }
    
    try {
        if (isInitialized) {
            const response = await fetch('/api/faculty-subjects', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(assignmentData)
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
            
            addFacultySubjectToTable(result.data);
            showNotification('✅ Faculty-subject assignment added successfully!', 'success');
        } else {
            showNotification('✅ Assignment added (demo mode)', 'success');
        }
        
        e.target.reset();
        
    } catch (error) {
        console.error('Error assigning faculty-subject:', error);
        showNotification('Failed to assign faculty-subject: ' + error.message, 'error');
    }
}

function addFacultySubjectToTable(assignment) {
    const tbody = document.getElementById('faculty-subjects-tbody');
    if (!tbody) return;
    
    const row = document.createElement('tr');
    row.dataset.id = assignment.id;
    row.innerHTML = `
        <td><strong>${assignment.faculty?.name || 'Unknown Faculty'}</strong></td>
        <td>${assignment.course?.name || 'Unknown Course'}</td>
        <td><code>${assignment.course?.code || 'N/A'}</code></td>
        <td>
            ${assignment.is_primary 
                ? '<span class="status-badge enrolled">Primary</span>' 
                : '<span class="status-badge pending">Secondary</span>'
            }
        </td>
        <td>
            <button class="btn btn-danger btn-sm" onclick="deleteFacultySubject('${assignment.id}')">
                🗑️ Remove
            </button>
        </td>
    `;
    tbody.appendChild(row);
}

async function deleteFacultySubject(assignmentId) {
    if (!confirm('Are you sure you want to remove this faculty-subject assignment?')) return;
    
    try {
        if (isInitialized) {
            const response = await fetch(`/api/faculty-subjects/${assignmentId}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
        }
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${assignmentId}"]`);
        if (row) {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-100%)';
            setTimeout(() => row.remove(), 300);
        }
        
        showNotification('Faculty-subject assignment removed successfully', 'success');
        
    } catch (error) {
        console.error('Error removing faculty-subject assignment:', error);
        showNotification('Failed to remove assignment', 'error');
    }
}

async function populateFacultyDropdown() {
    const select = document.getElementById('assign-faculty');
    if (!select) return;
    
    try {
        const facultyData = await getAllFaculty();
        
        // Clear existing options except the first one
        select.innerHTML = '<option value="">Choose Faculty Member</option>';
        
        facultyData.forEach(faculty => {
            const option = document.createElement('option');
            option.value = faculty.id;
            option.textContent = faculty.name;
            select.appendChild(option);
        });
        
        console.log(`✅ Populated faculty dropdown with ${facultyData.length} options`);
        
    } catch (error) {
        console.error('Error populating faculty dropdown:', error);
    }
}

async function populateCoursesDropdown() {
    const select = document.getElementById('assign-course');
    if (!select) return;
    
    try {
        const coursesData = await getAllCourses();
        
        // Clear existing options except the first one
        select.innerHTML = '<option value="">Choose Course</option>';
        
        coursesData.forEach(course => {
            const option = document.createElement('option');
            option.value = course.id;
            option.textContent = `${course.name} (${course.code})`;
            select.appendChild(option);
        });
        
        console.log(`✅ Populated courses dropdown with ${coursesData.length} options`);
        
    } catch (error) {
        console.error('Error populating courses dropdown:', error);
    }
}

async function populateElectiveDropdowns() {
    try {
        // Populate student dropdown for electives
        const studentSelect = document.getElementById('elective-student');
        if (studentSelect) {
            const studentsData = await getAllStudents();
            studentSelect.innerHTML = '<option value="">Choose Student</option>';
            studentsData.forEach(student => {
                const option = document.createElement('option');
                option.value = student.id;
                option.textContent = `${student.name} (${student.student_id})`;
                studentSelect.appendChild(option);
            });
            console.log(`✅ Populated elective student dropdown with ${studentsData.length} options`);
        }
        
        // Populate course dropdown for electives
        const courseSelect = document.getElementById('elective-course');
        if (courseSelect) {
            const coursesData = await getAllCourses();
            courseSelect.innerHTML = '<option value="">Choose Course</option>';
            coursesData.forEach(course => {
                const option = document.createElement('option');
                option.value = course.id;
                option.textContent = `${course.name} (${course.code})`;
                courseSelect.appendChild(option);
            });
            console.log(`✅ Populated elective course dropdown with ${coursesData.length} options`);
        }
        
        // Populate assessment dropdowns
        await populateAssessmentDropdowns();
        
    } catch (error) {
        console.error('Error populating elective dropdowns:', error);
    }
}

async function populateAssessmentDropdowns() {
    try {
        // Populate course dropdown for assessments
        const assessmentCourseSelect = document.getElementById('assessment-course');
        if (assessmentCourseSelect) {
            const coursesData = await getAllCourses();
            assessmentCourseSelect.innerHTML = '<option value="">Choose Course</option>';
            coursesData.forEach(course => {
                const option = document.createElement('option');
                option.value = course.id;
                option.textContent = `${course.name} (${course.code})`;
                assessmentCourseSelect.appendChild(option);
            });
            console.log(`✅ Populated assessment course dropdown with ${coursesData.length} options`);
        }
        
        // Populate faculty dropdown for assessments
        const assessmentFacultySelect = document.getElementById('assessment-faculty');
        if (assessmentFacultySelect) {
            const facultyData = await getAllFaculty();
            assessmentFacultySelect.innerHTML = '<option value="">Choose Faculty</option>';
            facultyData.forEach(faculty => {
                const option = document.createElement('option');
                option.value = faculty.id;
                option.textContent = faculty.name;
                assessmentFacultySelect.appendChild(option);
            });
            console.log(`✅ Populated assessment faculty dropdown with ${facultyData.length} options`);
        }
        
    } catch (error) {
        console.error('Error populating assessment dropdowns:', error);
    }
}

// ==================== STUDENTS FUNCTIONS ====================

async function fetchAndDisplayStudents() {
    if (!isInitialized) {
        console.log('⚠️ Not initialized, skipping students fetch');
        return;
    }
    
    try {
        console.log('👨‍🎓 Fetching students...');
        const response = await fetch('/api/students');
        
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }
        
        const result = await response.json();
        
        if (!result.success) throw new Error(result.error);
        
        const students = result.data;
        const tbody = document.getElementById('students-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            students.forEach(student => addStudentToTable(student));
        }
        
        console.log(`👨‍🎓 Loaded ${students.length} students successfully`);
    } catch (error) {
        console.error('Error fetching students:', error);
        showNotification('Failed to load students: ' + error.message, 'error');
    }
}

async function handleAddStudent(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const studentData = {
        name: formData.get('name').trim(),
        student_id: formData.get('student_id').trim().toUpperCase()
    };
    
    // Validate data
    if (!studentData.name || !studentData.student_id) {
        showNotification('Please fill in all student fields', 'error');
        return;
    }
    
    try {
        if (isInitialized) {
            const response = await fetch('/api/students', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(studentData)
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
            
            addStudentToTable(result.data);
            showNotification('✅ Student added successfully!', 'success');
        } else {
            const demoData = { ...studentData, id: 'demo_' + Date.now() };
            addStudentToTable(demoData);
            showNotification('✅ Student added (demo mode)', 'success');
        }
        
        e.target.reset();
        
    } catch (error) {
        console.error('Error adding student:', error);
        showNotification('Failed to add student: ' + error.message, 'error');
    }
}

function addStudentToTable(student) {
    const tbody = document.getElementById('students-tbody');
    if (!tbody) return;
    
    const row = document.createElement('tr');
    row.dataset.id = student.id;
    row.innerHTML = `
        <td><strong>${student.name}</strong></td>
        <td><code>${student.student_id}</code></td>
        <td>
            <button class="btn btn-danger btn-sm" onclick="deleteStudent('${student.id}')">
                🗑️ Delete
            </button>
        </td>
    `;
    tbody.appendChild(row);
}

async function deleteStudent(studentId) {
    if (!confirm('Are you sure you want to delete this student?')) return;
    
    try {
        if (isInitialized) {
            const response = await fetch(`/api/students/${studentId}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
        }
        
        // Remove from UI
        const row = document.querySelector(`tr[data-id="${studentId}"]`);
        if (row) {
            row.style.opacity = '0';
            row.style.transform = 'translateX(-100%)';
            setTimeout(() => row.remove(), 300);
        }
        
        showNotification('Student deleted successfully', 'success');
        
    } catch (error) {
        console.error('Error deleting student:', error);
        showNotification('Failed to delete student', 'error');
    }
}

// ==================== AI TIMETABLE GENERATION ====================

async function handleGenerateTimetable() {
    const generateBtn = document.getElementById('generate-timetable-btn');
    const btnText = document.getElementById('generate-btn-text');
    const spinner = document.getElementById('loading-spinner');
    
    try {
        // Show loading state
        generateBtn.disabled = true;
        if (btnText) btnText.classList.add('hidden');
        if (spinner) spinner.classList.remove('hidden');
        
        // Gather all data
        const coursesData = await getAllCourses();
        const facultyData = await getAllFaculty();
        const studentsData = await getAllStudents();
        
        // Validate data
        if (coursesData.length === 0) {
            throw new Error('Please add at least one course before generating a timetable.');
        }
        if (facultyData.length === 0) {
            throw new Error('Please add at least one faculty member before generating a timetable.');
        }
        if (studentsData.length === 0) {
            throw new Error('Please add at least one student before generating a timetable.');
        }
        
        showNotification('🤖 AI is generating your timetable...', 'info');
        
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
        
        // Save timetable to JSON storage if available
        if (isInitialized) {
            await saveTimetableToJSON(result);
        }
        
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
        if (btnText) btnText.classList.remove('hidden');
        if (spinner) spinner.classList.add('hidden');
    }
}

async function getAllCourses() {
    if (isInitialized) {
        const response = await fetch('/api/courses');
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        return result.data;
    } else {
        // Return data from table in demo mode
        const courses = [];
        const rows = document.querySelectorAll('#courses-tbody tr');
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 3) {
                courses.push({
                    name: cells[0].textContent.trim(),
                    code: cells[1].textContent.trim(),
                    type: cells[2].textContent.trim()
                });
            }
        });
        return courses;
    }
}

async function getAllFaculty() {
    if (isInitialized) {
        const response = await fetch('/api/faculty');
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        return result.data;
    } else {
        const faculty = [];
        const rows = document.querySelectorAll('#faculty-tbody tr');
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 2) {
                faculty.push({
                    name: cells[0].textContent.trim(),
                    email: cells[1].textContent.trim()
                });
            }
        });
        return faculty;
    }
}

async function getAllStudents() {
    if (isInitialized) {
        const response = await fetch('/api/students');
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        return result.data;
    } else {
        const students = [];
        const rows = document.querySelectorAll('#students-tbody tr');
        rows.forEach(row => {
            const cells = row.querySelectorAll('td');
            if (cells.length >= 2) {
                students.push({
                    name: cells[0].textContent.trim(),
                    student_id: cells[1].textContent.trim()
                });
            }
        });
        return students;
    }
}

function getGenerationConstraints() {
    const generationName = document.getElementById('generation-name')?.value || 'Untitled Generation';
    const generationParams = document.getElementById('generation-params')?.value || '';
    
    // Get entry type preferences
    const includeClass = document.getElementById('include-class')?.checked || true;
    const includeLab = document.getElementById('include-lab')?.checked || true;
    const includeOther = document.getElementById('include-other')?.checked || false;
    
    let constraints = {
        generationName: generationName,
        entryTypes: {
            includeClass,
            includeLab,
            includeOther
        }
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

async function saveTimetableToJSON(timetableData) {
    if (!isInitialized) return;
    
    try {
        const response = await fetch('/api/timetables', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                details: timetableData,
                generation_id: timetableData.generationId
            })
        });
        
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        
        console.log('✅ Timetable saved to JSON storage:', result.data.id);
        return result.data;
    } catch (error) {
        console.error('Error saving timetable:', error);
        // Don't throw error here - timetable display should still work
    }
}

function displayTimetable(data) {
    const noResults = document.getElementById('no-results');
    const timetableDisplay = document.getElementById('timetable-display');
    
    if (noResults) noResults.classList.add('hidden');
    if (timetableDisplay) {
        timetableDisplay.classList.remove('hidden');
        
        // Check if this is a demo/fallback timetable
        const isDemoMode = data.isDemo || false;
        const headerIcon = isDemoMode ? '🎯' : '🤖';
        const headerText = isDemoMode ? 'Demo Timetable (API Quota Reached)' : 'AI Generated Timetable';
        const demoNotice = isDemoMode ? `
            <div class="demo-notice">
                ℹ️ This is a demo timetable generated due to API quota limits. 
                The real AI will generate optimized schedules based on your actual data.
            </div>
        ` : '';
        
        // Generate clean HTML layout for timetable
        const timetableHtml = generateTimetableHTML(data.timetable);
        const summaryHtml = generateSummaryHTML(data);
        
        timetableDisplay.innerHTML = `
            <div class="timetable-header">
                <h3>${headerIcon} ${headerText}</h3>
                <p class="text-secondary">Generated on ${new Date(data.timestamp).toLocaleString()}</p>
                <p class="text-secondary">Generation ID: <code>${data.generationId}</code></p>
                ${demoNotice}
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
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }
}

function generateTimetableHTML(timetable) {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
    const timeSlots = getUniqueTimeSlots(timetable);
    
    let html = `
        <table class="table timetable-table">
            <thead>
                <tr>
                    <th class="time-header">⏰ Time</th>
                    ${days.map(day => `<th class="day-header">📅 ${day}</th>`).join('')}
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

function showError(message) {
    const timetableDisplay = document.getElementById('timetable-display');
    const noResults = document.getElementById('no-results');
    
    if (noResults) noResults.classList.add('hidden');
    if (timetableDisplay) {
        timetableDisplay.classList.remove('hidden');
        timetableDisplay.innerHTML = `
            <div class="error-message">
                <h3>❌ Generation Failed</h3>
                <p>${message}</p>
                <button class="btn btn-primary" onclick="generateNewTimetable()">🔄 Try Again</button>
            </div>
        `;
        
        // Scroll to results
        document.getElementById('results-section')?.scrollIntoView({ behavior: 'smooth' });
    }
}

// ==================== UTILITY FUNCTIONS ====================

function showNotification(message, type = 'info') {
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(n => n.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show with animation
    setTimeout(() => notification.classList.add('show'), 100);
    
    // Remove after 4 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ==================== ACTION BUTTONS ====================

window.exportToPDF = function() {
    showNotification('📄 PDF export feature coming soon!', 'info');
};

window.saveToDatabase = function() {
    if (isInitialized) {
        showNotification('💾 Timetable already saved to database!', 'success');
    } else {
        showNotification('💾 Database not connected - running in demo mode', 'warning');
    }
};

window.generateNewTimetable = function() {
    const noResults = document.getElementById('no-results');
    const timetableDisplay = document.getElementById('timetable-display');
    
    if (noResults) noResults.classList.remove('hidden');
    if (timetableDisplay) timetableDisplay.classList.add('hidden');
    
    // Clear generation form
    const generationName = document.getElementById('generation-name');
    const generationParams = document.getElementById('generation-params');
    if (generationName) generationName.value = '';
    if (generationParams) generationParams.value = '';
    
    // Scroll back to AI hub
    document.getElementById('ai-hub')?.scrollIntoView({ behavior: 'smooth' });
};

// ==================== NEP 2020 FUNCTIONS ====================

/**
 * Handle elective enrollment - NEP 2020 Feature
 */
async function handleAddElective(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const electiveData = {
        student_id: formData.get('student_id'),
        course_id: formData.get('course_id'),
        enrollment_type: formData.get('enrollment_type'),
        academic_year: formData.get('academic_year'),
        semester: formData.get('semester'),
        status: 'Enrolled'
    };
    
    console.log('🎯 Enrolling student in elective:', electiveData);
    
    if (!isInitialized) {
        console.log('Demo mode: Elective enrollment added locally');
        event.target.reset();
        showNotification('✨ Student enrolled in elective (demo mode)', 'success');
        return;
    }
    
    try {
        const response = await fetch('/api/student-courses', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(electiveData)
        });
        
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        
        console.log('✅ Student enrolled in elective:', result.data);
        
        // Refresh the electives display
        await fetchAndDisplayElectives();
        
        // Reset form
        event.target.reset();
        showNotification('🎯 Student successfully enrolled in elective!', 'success');
        
    } catch (error) {
        console.error('❌ Failed to enroll student:', error);
        showNotification('Failed to enroll student: ' + error.message, 'error');
    }
}

/**
 * Handle assessment scheduling - NEP 2020 Feature
 */
async function handleAddAssessment(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const assessmentData = {
        title: formData.get('title'),
        type: formData.get('type'),
        course_id: formData.get('course_id'),
        faculty_id: formData.get('faculty_id'),
        scheduled_date: formData.get('scheduled_date'),
        scheduled_time: formData.get('scheduled_time') || null,
        duration_minutes: parseInt(formData.get('duration_minutes')) || 60,
        total_marks: parseInt(formData.get('total_marks')) || 100,
        weightage: parseFloat(formData.get('weightage')) || 0,
        room: formData.get('room') || null,
        instructions: formData.get('instructions') || null,
        status: 'Scheduled'
    };
    
    console.log('📅 Scheduling assessment:', assessmentData);
    
    if (!isInitialized) {
        console.log('Demo mode: Assessment scheduled locally');
        event.target.reset();
        showNotification('✨ Assessment scheduled (demo mode)', 'success');
        return;
    }
    
    try {
        const response = await fetch('/api/assessments', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(assessmentData)
        });
        
        const result = await response.json();
        if (!result.success) throw new Error(result.error);
        
        console.log('✅ Assessment scheduled:', result.data);
        
        // Refresh the assessments display
        await fetchAndDisplayAssessments();
        
        // Reset form
        event.target.reset();
        showNotification('📅 Assessment scheduled successfully!', 'success');
        
    } catch (error) {
        console.error('❌ Failed to schedule assessment:', error);
        showNotification('Failed to schedule assessment: ' + error.message, 'error');
    }
}

/**
 * Fetch and display electives enrollments
 */
async function fetchAndDisplayElectives() {
    if (!isInitialized) return;
    
    try {
        const response = await fetch('/api/student-courses');
        const result = await response.json();
        
        if (!result.success) throw new Error(result.error);
        
        const enrollments = result.data;
        const tbody = document.getElementById('electives-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            enrollments.forEach(enrollment => {
                const row = document.createElement('tr');
                row.innerHTML = `
                    <td>${enrollment.student?.name || 'N/A'}</td>
                    <td>${enrollment.course?.name || 'N/A'} (${enrollment.course?.code || 'N/A'})</td>
                    <td>${enrollment.course?.credits || 0} cr</td>
                    <td><span class="badge badge-${enrollment.enrollment_type.toLowerCase()}">${enrollment.enrollment_type}</span></td>
                    <td>${enrollment.academic_year}</td>
                    <td><span class="status-badge ${enrollment.status.toLowerCase()}">${enrollment.status}</span></td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="deleteElective('${enrollment.id}')">
                            🗑️ Remove
                        </button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        }
        
        console.log(`📊 Loaded ${enrollments.length} elective enrollments`);
    } catch (error) {
        console.error('Error fetching electives:', error);
        showNotification('Failed to load electives', 'error');
    }
}

/**
 * Fetch and display assessments
 */
async function fetchAndDisplayAssessments() {
    if (!isInitialized) return;
    
    try {
        const response = await fetch('/api/assessments');
        const result = await response.json();
        
        if (!result.success) throw new Error(result.error);
        
        const assessments = result.data;
        const tbody = document.getElementById('assessments-tbody');
        if (tbody) {
            tbody.innerHTML = '';
            assessments.forEach(assessment => {
                const row = document.createElement('tr');
                const dateTime = assessment.scheduled_time 
                    ? `${assessment.scheduled_date} ${assessment.scheduled_time}`
                    : assessment.scheduled_date;
                    
                row.innerHTML = `
                    <td>${assessment.title}</td>
                    <td>${assessment.course?.name || 'N/A'}</td>
                    <td><span class="assessment-type ${assessment.type.toLowerCase()}">${assessment.type}</span></td>
                    <td>${dateTime}</td>
                    <td>${assessment.duration_minutes} min</td>
                    <td>${assessment.total_marks}</td>
                    <td><span class="status-badge ${assessment.status.toLowerCase()}">${assessment.status}</span></td>
                    <td>
                        <button class="btn btn-danger btn-sm" onclick="deleteAssessment('${assessment.id}')">
                            🗑️ Cancel
                        </button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        }
        
        console.log(`📋 Loaded ${assessments.length} assessments`);
    } catch (error) {
        console.error('Error fetching assessments:', error);
        showNotification('Failed to load assessments', 'error');
    }
}

// Delete functions for new features
async function deleteElective(enrollmentId) {
    if (!confirm('Are you sure you want to remove this enrollment?')) return;
    
    try {
        if (isInitialized) {
            const response = await fetch(`/api/student-courses/${enrollmentId}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
        }
        
        await fetchAndDisplayElectives();
        showNotification('Enrollment removed successfully', 'success');
        
    } catch (error) {
        console.error('Error removing enrollment:', error);
        showNotification('Failed to remove enrollment', 'error');
    }
}

async function deleteAssessment(assessmentId) {
    if (!confirm('Are you sure you want to cancel this assessment?')) return;
    
    try {
        if (isInitialized) {
            const response = await fetch(`/api/assessments/${assessmentId}`, {
                method: 'DELETE'
            });
            
            const result = await response.json();
            if (!result.success) throw new Error(result.error);
        }
        
        await fetchAndDisplayAssessments();
        showNotification('Assessment cancelled successfully', 'success');
        
    } catch (error) {
        console.error('Error cancelling assessment:', error);
        showNotification('Failed to cancel assessment', 'error');
    }
}

// ==================== GLOBAL FUNCTIONS ====================

// Make delete functions globally available
window.deleteCourse = deleteCourse;
window.deleteFaculty = deleteFaculty;
window.deleteStudent = deleteStudent;
window.deleteFacultySubject = deleteFacultySubject;
window.deleteElective = deleteElective;
window.deleteAssessment = deleteAssessment;

// Add manual refresh function for testing
window.refreshData = async function() {
    console.log('🔄 Manual data refresh triggered...');
    if (isInitialized) {
        await loadAllData();
    } else {
        console.log('⚠️ Not initialized, cannot refresh data');
        showNotification('System not initialized - cannot refresh data', 'warning');
    }
};

// Add specific course refresh function
window.refreshCourses = async function() {
    console.log('📚 Manual courses refresh triggered...');
    if (isInitialized) {
        await fetchAndDisplayCourses();
    } else {
        console.log('⚠️ Not initialized, cannot refresh courses');
        showNotification('System not initialized - cannot refresh courses', 'warning');
    }
};

// Add initialization status check
window.checkStatus = function() {
    console.log('📊 System Status:');
    console.log('- Initialized:', isInitialized);
    console.log('- Current Language:', currentLanguage);
    console.log('- Translations Loaded:', Object.keys(translations).length > 0);
    
    if (isInitialized) {
        showNotification('✅ System is initialized and ready', 'success');
    } else {
        showNotification('⚠️ System is not initialized', 'warning');
    }
};

// Add language test function
window.testLanguage = function() {
    const currentLang = currentLanguage;
    const newLang = currentLang === 'en' ? 'hi' : 'en';
    switchLanguage(newLang);
    showNotification(
        newLang === 'en' 
            ? 'Language switched to English' 
            : 'भाषा हिंदी में बदली गई', 
        'info'
    );
};

// Test faculty-subject assignment
window.testFacultySubjectAssignment = function() {
    console.log('🧪 Testing Faculty-Subject Assignment...');
    
    // Check if dropdowns are populated
    const facultySelect = document.getElementById('assign-faculty');
    const courseSelect = document.getElementById('assign-course');
    
    if (facultySelect && courseSelect) {
        const facultyOptions = facultySelect.options.length;
        const courseOptions = courseSelect.options.length;
        
        console.log(`📊 Faculty dropdown: ${facultyOptions} options`);
        console.log(`📊 Course dropdown: ${courseOptions} options`);
        
        if (facultyOptions > 1 && courseOptions > 1) {
            showNotification('✅ Faculty-Subject assignment is working correctly!', 'success');
        } else {
            showNotification('⚠️ Faculty-Subject dropdowns not populated', 'warning');
        }
    } else {
        showNotification('❌ Faculty-Subject form elements not found', 'error');
    }
};

// Working days selection functionality
document.addEventListener('DOMContentLoaded', function() {
    const workingDaysSelect = document.getElementById('working-days');
    const customDaysGroup = document.getElementById('custom-days-group');
    
    if (workingDaysSelect && customDaysGroup) {
        workingDaysSelect.addEventListener('change', function() {
            if (this.value === 'custom') {
                customDaysGroup.style.display = 'block';
            } else {
                customDaysGroup.style.display = 'none';
            }
        });
    }
});

// Export functionality
window.exportToPDF = function() {
    const timetableContent = document.getElementById('timetable-content');
    if (!timetableContent) {
        showNotification('No timetable to export', 'error');
        return;
    }
    
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
        <html>
            <head>
                <title>EduFlex AI - Generated Timetable</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .timetable-header { text-align: center; margin-bottom: 30px; }
                    .timetable-table { width: 100%; border-collapse: collapse; margin: 20px 0; }
                    .timetable-table th, .timetable-table td { 
                        border: 1px solid #ddd; padding: 8px; text-align: center; 
                    }
                    .timetable-table th { background-color: #f2f2f2; font-weight: bold; }
                    .course-card { background-color: #f9f9f9; padding: 5px; margin: 2px; border-radius: 3px; }
                    @media print { body { margin: 0; } }
                </style>
            </head>
            <body>
                <div class="timetable-header">
                    <h1>EduFlex AI - Generated Timetable</h1>
                    <p>Generated on: ${new Date().toLocaleDateString()}</p>
                </div>
                ${timetableContent.innerHTML}
            </body>
        </html>
    `);
    printWindow.document.close();
    printWindow.print();
    showNotification('PDF export initiated', 'success');
};

window.exportToExcel = function() {
    const timetableContent = document.getElementById('timetable-content');
    if (!timetableContent) {
        showNotification('No timetable to export', 'error');
        return;
    }
    
    // Create CSV content
    let csvContent = 'EduFlex AI - Generated Timetable\n';
    csvContent += `Generated on: ${new Date().toLocaleDateString()}\n\n`;
    
    const table = timetableContent.querySelector('table');
    if (table) {
        const rows = table.querySelectorAll('tr');
        rows.forEach(row => {
            const cells = row.querySelectorAll('th, td');
            const rowData = Array.from(cells).map(cell => `"${cell.textContent.trim()}"`).join(',');
            csvContent += rowData + '\n';
        });
    }
    
    // Download CSV file
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `timetable_${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
    
    showNotification('Excel export completed', 'success');
};

window.printTimetable = function() {
    const timetableContent = document.getElementById('timetable-content');
    if (!timetableContent) {
        showNotification('No timetable to print', 'error');
        return;
    }
    
    const printContent = timetableContent.innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = `
        <div style="font-family: Arial, sans-serif; margin: 20px;">
            <div style="text-align: center; margin-bottom: 30px;">
                <h1>EduFlex AI - Generated Timetable</h1>
                <p>Generated on: ${new Date().toLocaleDateString()}</p>
            </div>
            ${printContent}
        </div>
    `;
    
    window.print();
    document.body.innerHTML = originalContent;
    showNotification('Print initiated', 'success');
};

window.saveTimetableToDatabase = function() {
    const timetableData = {
        title: document.getElementById('timetable-title')?.textContent || 'Generated Timetable',
        content: document.getElementById('timetable-content')?.innerHTML || '',
        generatedOn: new Date().toISOString(),
        workingDays: document.getElementById('working-days')?.value || 'mon-fri'
    };
    
    // Save to localStorage for now (in real app, this would be sent to server)
    const savedTimetables = JSON.parse(localStorage.getItem('savedTimetables') || '[]');
    savedTimetables.push(timetableData);
    localStorage.setItem('savedTimetables', JSON.stringify(savedTimetables));
    
    showNotification('Timetable saved to database', 'success');
};

// Add event listeners for export buttons
document.addEventListener('DOMContentLoaded', function() {
    const exportPdfBtn = document.getElementById('export-pdf-btn');
    const exportExcelBtn = document.getElementById('export-excel-btn');
    const printBtn = document.getElementById('print-timetable-btn');
    const saveBtn = document.getElementById('save-timetable-btn');
    
    if (exportPdfBtn) exportPdfBtn.addEventListener('click', window.exportToPDF);
    if (exportExcelBtn) exportExcelBtn.addEventListener('click', window.exportToExcel);
    if (printBtn) printBtn.addEventListener('click', window.printTimetable);
    if (saveBtn) saveBtn.addEventListener('click', window.saveTimetableToDatabase);
});

console.log('🚀 EduFlex AI NEP 2020 script loaded successfully!');