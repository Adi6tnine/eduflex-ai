/**
 * EduFlex AI - JSON Data Storage System
 * Handles all CRUD operations using local JSON files
 */

const fs = require('fs');
const path = require('path');

class DataStorage {
    constructor() {
        this.dataDir = path.join(__dirname, 'data');
        this.ensureDataDirectory();
        this.initializeDataFiles();
    }

    ensureDataDirectory() {
        if (!fs.existsSync(this.dataDir)) {
            fs.mkdirSync(this.dataDir, { recursive: true });
        }
    }

    initializeDataFiles() {
        const files = {
            'courses.json': [],
            'faculty.json': [],
            'students.json': [],
            'faculty-subjects.json': [],
            'student-courses.json': [],
            'assessments.json': [],
            'timetables.json': []
        };

        Object.entries(files).forEach(([filename, defaultData]) => {
            const filepath = path.join(this.dataDir, filename);
            if (!fs.existsSync(filepath)) {
                fs.writeFileSync(filepath, JSON.stringify(defaultData, null, 2));
            }
        });
    }

    // Generic CRUD operations
    async readData(filename) {
        try {
            const filepath = path.join(this.dataDir, filename);
            const data = fs.readFileSync(filepath, 'utf8');
            return JSON.parse(data);
        } catch (error) {
            console.error(`Error reading ${filename}:`, error);
            return [];
        }
    }

    async writeData(filename, data) {
        try {
            const filepath = path.join(this.dataDir, filename);
            fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
            return true;
        } catch (error) {
            console.error(`Error writing ${filename}:`, error);
            return false;
        }
    }

    generateId() {
        return 'id_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
    }

    // Courses CRUD
    async getAllCourses() {
        return await this.readData('courses.json');
    }

    async getCourseById(id) {
        const courses = await this.getAllCourses();
        return courses.find(course => course.id === id);
    }

    async createCourse(courseData) {
        const courses = await this.getAllCourses();
        const newCourse = {
            id: this.generateId(),
            ...courseData,
            created_at: new Date().toISOString()
        };
        courses.push(newCourse);
        await this.writeData('courses.json', courses);
        return newCourse;
    }

    async updateCourse(id, updateData) {
        const courses = await this.getAllCourses();
        const index = courses.findIndex(course => course.id === id);
        if (index !== -1) {
            courses[index] = { ...courses[index], ...updateData, updated_at: new Date().toISOString() };
            await this.writeData('courses.json', courses);
            return courses[index];
        }
        return null;
    }

    async deleteCourse(id) {
        const courses = await this.getAllCourses();
        const filteredCourses = courses.filter(course => course.id !== id);
        await this.writeData('courses.json', filteredCourses);
        return true;
    }

    // Faculty CRUD
    async getAllFaculty() {
        return await this.readData('faculty.json');
    }

    async getFacultyById(id) {
        const faculty = await this.getAllFaculty();
        return faculty.find(member => member.id === id);
    }

    async createFaculty(facultyData) {
        const faculty = await this.getAllFaculty();
        const newFaculty = {
            id: this.generateId(),
            ...facultyData,
            created_at: new Date().toISOString()
        };
        faculty.push(newFaculty);
        await this.writeData('faculty.json', faculty);
        return newFaculty;
    }

    async updateFaculty(id, updateData) {
        const faculty = await this.getAllFaculty();
        const index = faculty.findIndex(member => member.id === id);
        if (index !== -1) {
            faculty[index] = { ...faculty[index], ...updateData, updated_at: new Date().toISOString() };
            await this.writeData('faculty.json', faculty);
            return faculty[index];
        }
        return null;
    }

    async deleteFaculty(id) {
        const faculty = await this.getAllFaculty();
        const filteredFaculty = faculty.filter(member => member.id !== id);
        await this.writeData('faculty.json', filteredFaculty);
        return true;
    }

    // Students CRUD
    async getAllStudents() {
        return await this.readData('students.json');
    }

    async getStudentById(id) {
        const students = await this.getAllStudents();
        return students.find(student => student.id === id);
    }

    async createStudent(studentData) {
        const students = await this.getAllStudents();
        const newStudent = {
            id: this.generateId(),
            ...studentData,
            created_at: new Date().toISOString()
        };
        students.push(newStudent);
        await this.writeData('students.json', students);
        return newStudent;
    }

    async updateStudent(id, updateData) {
        const students = await this.getAllStudents();
        const index = students.findIndex(student => student.id === id);
        if (index !== -1) {
            students[index] = { ...students[index], ...updateData, updated_at: new Date().toISOString() };
            await this.writeData('students.json', students);
            return students[index];
        }
        return null;
    }

    async deleteStudent(id) {
        const students = await this.getAllStudents();
        const filteredStudents = students.filter(student => student.id !== id);
        await this.writeData('students.json', filteredStudents);
        return true;
    }

    // Faculty-Subjects CRUD
    async getAllFacultySubjects() {
        return await this.readData('faculty-subjects.json');
    }

    async createFacultySubject(assignmentData) {
        const assignments = await this.getAllFacultySubjects();
        const newAssignment = {
            id: this.generateId(),
            ...assignmentData,
            created_at: new Date().toISOString()
        };
        assignments.push(newAssignment);
        await this.writeData('faculty-subjects.json', assignments);
        return newAssignment;
    }

    async deleteFacultySubject(id) {
        const assignments = await this.getAllFacultySubjects();
        const filteredAssignments = assignments.filter(assignment => assignment.id !== id);
        await this.writeData('faculty-subjects.json', filteredAssignments);
        return true;
    }

    // Student-Courses CRUD
    async getAllStudentCourses() {
        return await this.readData('student-courses.json');
    }

    async createStudentCourse(enrollmentData) {
        const enrollments = await this.getAllStudentCourses();
        const newEnrollment = {
            id: this.generateId(),
            ...enrollmentData,
            created_at: new Date().toISOString()
        };
        enrollments.push(newEnrollment);
        await this.writeData('student-courses.json', enrollments);
        return newEnrollment;
    }

    async deleteStudentCourse(id) {
        const enrollments = await this.getAllStudentCourses();
        const filteredEnrollments = enrollments.filter(enrollment => enrollment.id !== id);
        await this.writeData('student-courses.json', filteredEnrollments);
        return true;
    }

    // Assessments CRUD
    async getAllAssessments() {
        return await this.readData('assessments.json');
    }

    async createAssessment(assessmentData) {
        const assessments = await this.getAllAssessments();
        const newAssessment = {
            id: this.generateId(),
            ...assessmentData,
            created_at: new Date().toISOString()
        };
        assessments.push(newAssessment);
        await this.writeData('assessments.json', assessments);
        return newAssessment;
    }

    async deleteAssessment(id) {
        const assessments = await this.getAllAssessments();
        const filteredAssessments = assessments.filter(assessment => assessment.id !== id);
        await this.writeData('assessments.json', filteredAssessments);
        return true;
    }

    // Timetables CRUD
    async getAllTimetables() {
        return await this.readData('timetables.json');
    }

    async createTimetable(timetableData) {
        const timetables = await this.getAllTimetables();
        const newTimetable = {
            id: this.generateId(),
            ...timetableData,
            created_at: new Date().toISOString()
        };
        timetables.push(newTimetable);
        await this.writeData('timetables.json', timetables);
        return newTimetable;
    }

    // Get data with relationships
    async getFacultySubjectsWithDetails() {
        const assignments = await this.getAllFacultySubjects();
        const faculty = await this.getAllFaculty();
        const courses = await this.getAllCourses();

        return assignments.map(assignment => ({
            ...assignment,
            faculty: faculty.find(f => f.id === assignment.faculty_id),
            course: courses.find(c => c.id === assignment.course_id)
        }));
    }

    async getStudentCoursesWithDetails() {
        const enrollments = await this.getAllStudentCourses();
        const students = await this.getAllStudents();
        const courses = await this.getAllCourses();

        return enrollments.map(enrollment => ({
            ...enrollment,
            student: students.find(s => s.id === enrollment.student_id),
            course: courses.find(c => c.id === enrollment.course_id)
        }));
    }

    async getAssessmentsWithDetails() {
        const assessments = await this.getAllAssessments();
        const faculty = await this.getAllFaculty();
        const courses = await this.getAllCourses();

        return assessments.map(assessment => ({
            ...assessment,
            faculty: faculty.find(f => f.id === assessment.faculty_id),
            course: courses.find(c => c.id === assessment.course_id)
        }));
    }
}

module.exports = DataStorage;

