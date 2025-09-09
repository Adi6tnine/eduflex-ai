// EduFlex AI - Frontend JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Theme toggle functionality
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    themeToggle.addEventListener('click', function() {
        body.classList.toggle('dark-theme');
        themeToggle.textContent = body.classList.contains('dark-theme') ? '☀️' : '🌙';
    });

    // Form handling for courses
    const coursesForm = document.getElementById('courses-form');
    const coursesTbody = document.getElementById('courses-tbody');
    
    coursesForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(coursesForm);
        const course = {
            name: formData.get('name'),
            code: formData.get('code'),
            type: formData.get('type')
        };
        
        addCourseToTable(course);
        coursesForm.reset();
    });

    // Form handling for faculty
    const facultyForm = document.getElementById('faculty-form');
    const facultyTbody = document.getElementById('faculty-tbody');
    
    facultyForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(facultyForm);
        const faculty = {
            name: formData.get('name'),
            email: formData.get('email')
        };
        
        addFacultyToTable(faculty);
        facultyForm.reset();
    });

    // Form handling for students
    const studentsForm = document.getElementById('students-form');
    const studentsTbody = document.getElementById('students-tbody');
    
    studentsForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const formData = new FormData(studentsForm);
        const student = {
            name: formData.get('name'),
            student_id: formData.get('student_id')
        };
        
        addStudentToTable(student);
        studentsForm.reset();
    });

    // AI Timetable Generation
    const generateBtn = document.getElementById('generate-timetable-btn');
    const btnText = document.getElementById('generate-btn-text');
    const spinner = document.getElementById('loading-spinner');
    
    generateBtn.addEventListener('click', function() {
        generateTimetable();
    });

    function addCourseToTable(course) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${course.name}</td>
            <td>${course.code}</td>
            <td>${course.type}</td>
            <td><button class="btn btn-danger btn-sm" onclick="this.parentElement.parentElement.remove()">Delete</button></td>
        `;
        coursesTbody.appendChild(row);
    }

    function addFacultyToTable(faculty) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${faculty.name}</td>
            <td>${faculty.email}</td>
            <td><button class="btn btn-danger btn-sm" onclick="this.parentElement.parentElement.remove()">Delete</button></td>
        `;
        facultyTbody.appendChild(row);
    }

    function addStudentToTable(student) {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${student.name}</td>
            <td>${student.student_id}</td>
            <td><button class="btn btn-danger btn-sm" onclick="this.parentElement.parentElement.remove()">Delete</button></td>
        `;
        studentsTbody.appendChild(row);
    }

    async function generateTimetable() {
        // Show loading state
        generateBtn.disabled = true;
        btnText.classList.add('hidden');
        spinner.classList.remove('hidden');

        try {
            // Collect all data from the forms/tables
            const courses = collectCoursesData();
            const faculty = collectFacultyData();
            const students = collectStudentsData();
            const constraints = collectConstraints();

            // Validate that we have data to work with
            if (courses.length === 0 || faculty.length === 0 || students.length === 0) {
                throw new Error('Please add at least one course, faculty member, and student before generating a timetable.');
            }

            // Call our secure backend API
            const response = await fetch('/api/generate', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    courses,
                    faculty,
                    students,
                    constraints
                })
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || 'Failed to generate timetable');
            }

            const result = await response.json();
            
            // Show the AI-generated timetable
            showGeneratedTimetable(result);

        } catch (error) {
            console.error('Timetable generation failed:', error);
            showError(error.message);
        } finally {
            // Hide loading state
            generateBtn.disabled = false;
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');
        }
    }

    // Helper functions to collect data from tables
    function collectCoursesData() {
        const courses = [];
        const rows = coursesTbody.querySelectorAll('tr');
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

    function collectFacultyData() {
        const faculty = [];
        const rows = facultyTbody.querySelectorAll('tr');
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

    function collectStudentsData() {
        const students = [];
        const rows = studentsTbody.querySelectorAll('tr');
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

    function collectConstraints() {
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

    function showGeneratedTimetable(result) {
        const noResults = document.getElementById('no-results');
        const timetableDisplay = document.getElementById('timetable-display');
        
        noResults.classList.add('hidden');
        timetableDisplay.classList.remove('hidden');
        
        // Generate timetable HTML from AI response
        const timetableHtml = generateTimetableHTML(result.timetable);
        const summaryHtml = generateSummaryHTML(result);
        
        timetableDisplay.innerHTML = `
            <div class="timetable-header">
                <h3>AI Generated Timetable</h3>
                <p class="text-secondary">Generated on ${new Date(result.timestamp).toLocaleString()}</p>
                <p class="text-secondary">Generation ID: ${result.generationId}</p>
            </div>
            
            ${summaryHtml}
            
            <div class="timetable-grid">
                ${timetableHtml}
            </div>
            
            <div class="timetable-actions" style="margin-top: 1rem;">
                <button class="btn btn-primary" onclick="exportToPDF()">Export to PDF</button>
                <button class="btn btn-success" onclick="saveToDatabase()">Save to Database</button>
                <button class="btn btn-secondary" onclick="generateNewTimetable()">Generate New</button>
            </div>
        `;
        
        // Scroll to results
        document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
    }

    function generateTimetableHTML(timetable) {
        const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
        const timeSlots = getUniqueTimeSlots(timetable);
        
        let html = `
            <table class="table">
                <thead>
                    <tr>
                        <th>Time</th>
                        ${days.map(day => `<th>${day}</th>`).join('')}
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
                            <div class="course-info">
                                <strong>${slot.course}</strong><br>
                                <small>👨‍🏫 ${slot.faculty}</small><br>
                                <small>🏛️ ${slot.room}</small><br>
                                <span class="course-type ${slot.type.toLowerCase()}">${slot.type}</span>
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
                <h4>Generation Summary</h4>
                <div class="summary-stats">
                    <span class="stat">📚 Total Classes: ${summary.totalClasses || 'N/A'}</span>
                    <span class="stat">👨‍🏫 Faculty Utilization: ${summary.facultyUtilization || 'N/A'}</span>
                    <span class="stat">⚠️ Conflicts: ${summary.constraintsViolated?.length || 0}</span>
                </div>
                ${summary.recommendations?.length ? `
                    <div class="recommendations">
                        <h5>💡 Recommendations:</h5>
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
        timetableDisplay.classList.remove('hidden');
        timetableDisplay.innerHTML = `
            <div class="error-message">
                <h3>❌ Generation Failed</h3>
                <p>${message}</p>
                <button class="btn btn-primary" onclick="location.reload()">Try Again</button>
            </div>
        `;
        
        // Scroll to results
        document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
    }

    // Helper functions for actions
    window.exportToPDF = function() {
        alert('PDF export functionality will be implemented with a PDF library.');
    };

    window.saveToDatabase = function() {
        alert('Database save functionality will be implemented with backend integration.');
    };

    window.generateNewTimetable = function() {
        const noResults = document.getElementById('no-results');
        const timetableDisplay = document.getElementById('timetable-display');
        
        noResults.classList.remove('hidden');
        timetableDisplay.classList.add('hidden');
        
        // Scroll back to AI hub
        document.getElementById('ai-hub').scrollIntoView({ behavior: 'smooth' });
    };

    // Smooth scrolling for navigation links
    document.querySelectorAll('#nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
        });
    });
});