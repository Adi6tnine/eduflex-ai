-- EduFlex AI - Supabase SQL Schema
-- AI Timetabling System Database Schema

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Courses table
CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    code VARCHAR(50) NOT NULL UNIQUE,
    type VARCHAR(20) NOT NULL CHECK (type IN ('Lecture', 'Lab')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Faculty table
CREATE TABLE faculty (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Students table
CREATE TABLE students (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name VARCHAR(255) NOT NULL,
    student_id VARCHAR(50) NOT NULL UNIQUE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Timetables table
CREATE TABLE timetables (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    details JSONB NOT NULL,
    generation_id UUID NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_courses_code ON courses(code);
CREATE INDEX idx_courses_type ON courses(type);
CREATE INDEX idx_faculty_email ON faculty(email);
CREATE INDEX idx_students_student_id ON students(student_id);
CREATE INDEX idx_timetables_generation_id ON timetables(generation_id);
CREATE INDEX idx_timetables_created_at ON timetables(created_at);

-- Insert sample data for development (optional)
INSERT INTO courses (name, code, type) VALUES
('Data Structures', 'CS201', 'Lecture'),
('Data Structures Lab', 'CS201L', 'Lab'),
('Database Systems', 'CS301', 'Lecture'),
('Database Lab', 'CS301L', 'Lab'),
('Web Development', 'CS401', 'Lecture');

INSERT INTO faculty (name, email) VALUES
('Dr. Sarah Johnson', 'sarah.johnson@university.edu'),
('Prof. Michael Chen', 'michael.chen@university.edu'),
('Dr. Emily Rodriguez', 'emily.rodriguez@university.edu'),
('Prof. David Kumar', 'david.kumar@university.edu');

INSERT INTO students (name, student_id) VALUES
('Alex Thompson', 'ST2024001'),
('Priya Sharma', 'ST2024002'),
('James Wilson', 'ST2024003'),
('Aisha Patel', 'ST2024004'),
('Carlos Garcia', 'ST2024005');