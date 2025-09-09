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

    function generateTimetable() {
        // Show loading state
        generateBtn.disabled = true;
        btnText.classList.add('hidden');
        spinner.classList.remove('hidden');

        // Simulate AI generation (replace with actual API call)
        setTimeout(() => {
            // Hide loading state
            generateBtn.disabled = false;
            btnText.classList.remove('hidden');
            spinner.classList.add('hidden');

            // Show generated timetable
            showGeneratedTimetable();
        }, 3000);
    }

    function showGeneratedTimetable() {
        const noResults = document.getElementById('no-results');
        const timetableDisplay = document.getElementById('timetable-display');
        
        noResults.classList.add('hidden');
        timetableDisplay.classList.remove('hidden');
        
        // Sample timetable structure
        timetableDisplay.innerHTML = `
            <h3>Generated Timetable - ${new Date().toLocaleDateString()}</h3>
            <div class="timetable-grid">
                <table class="table">
                    <thead>
                        <tr>
                            <th>Time</th>
                            <th>Monday</th>
                            <th>Tuesday</th>
                            <th>Wednesday</th>
                            <th>Thursday</th>
                            <th>Friday</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>9:00 AM - 10:00 AM</td>
                            <td>Data Structures (CS201)</td>
                            <td>Database Systems (CS301)</td>
                            <td>Data Structures (CS201)</td>
                            <td>Web Development (CS401)</td>
                            <td>Database Lab (CS301L)</td>
                        </tr>
                        <tr>
                            <td>10:00 AM - 11:00 AM</td>
                            <td>Web Development (CS401)</td>
                            <td>Data Structures Lab (CS201L)</td>
                            <td>Database Systems (CS301)</td>
                            <td>Data Structures (CS201)</td>
                            <td>Web Development (CS401)</td>
                        </tr>
                        <tr>
                            <td>11:00 AM - 12:00 PM</td>
                            <td>Database Systems (CS301)</td>
                            <td>Web Development (CS401)</td>
                            <td>Data Structures Lab (CS201L)</td>
                            <td>Database Systems (CS301)</td>
                            <td>Data Structures (CS201)</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div style="margin-top: 1rem;">
                <button class="btn btn-primary">Export to PDF</button>
                <button class="btn btn-success">Save to Database</button>
            </div>
        `;
        
        // Scroll to results
        document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
    }

    // Smooth scrolling for navigation links
    document.querySelectorAll('#nav a').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
        });
    });
});