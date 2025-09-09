# EduFlex AI - Smart Timetabling System

## Overview

EduFlex AI is a web-based smart timetabling system designed for educational institutions. The application provides comprehensive management tools for courses, faculty, students, and includes an AI hub for intelligent scheduling decisions. The system features a modern, responsive interface with dark/light theme support and focuses on streamlining the complex process of academic timetable creation and management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Single Page Application (SPA)**: Built with vanilla HTML5, CSS3, and JavaScript without any frontend frameworks
- **Component-based Structure**: Organized into distinct sections (courses, faculty, students, AI hub, results) with modular form handling
- **Responsive Design**: Mobile-first approach using CSS Grid and Flexbox for layout management
- **Theme System**: Dynamic light/dark theme switching with CSS custom properties for consistent theming

### Styling and UI Framework
- **CSS Variables Architecture**: Centralized design system using CSS custom properties for colors, spacing, typography, and shadows
- **Modern CSS Features**: Utilizes CSS Grid, Flexbox, and custom properties for maintainable styling
- **Design System**: Consistent spacing scale, color palette, and typography hierarchy defined through CSS variables
- **Professional UI**: Clean, modern interface with proper accessibility considerations

### Client-Side State Management
- **Form-based Data Management**: Each section (courses, faculty, students) has dedicated form handling with client-side validation
- **Dynamic Table Updates**: Real-time addition of entries to data tables without page refresh
- **Local Theme Persistence**: Theme preferences maintained through DOM manipulation and event handling

### Data Structure Design
- **Course Management**: Handles course name, code, and type (Lecture/Lab) with structured form validation
- **Faculty Management**: Manages faculty information including name and email with proper form handling
- **Student Management**: Dedicated section for student data management (form structure referenced but not fully visible)

### User Experience Features
- **Navigation System**: Smooth scrolling navigation between different management sections
- **Form Reset**: Automatic form clearing after successful submissions
- **Visual Feedback**: Button states and form validation feedback for better user interaction
- **Accessibility**: ARIA labels and semantic HTML structure for screen reader compatibility

## External Dependencies

### Core Technologies
- **HTML5**: Modern semantic markup for structure and accessibility
- **CSS3**: Advanced styling with custom properties, Grid, and Flexbox
- **Vanilla JavaScript**: Pure JavaScript without external frameworks for DOM manipulation and event handling

### Browser APIs
- **DOM API**: For dynamic content manipulation and event handling
- **FormData API**: For form data processing and validation
- **Local Storage** (implied): For theme preference persistence

### Design Assets
- **Unicode Emoji**: Theme toggle icons (🌙/☀️) for visual feedback
- **System Fonts**: Uses system font stack for optimal performance and native look

Note: The current implementation appears to be a frontend-only prototype. The system is designed to be framework-agnostic and could easily integrate with various backend technologies and databases for full functionality.