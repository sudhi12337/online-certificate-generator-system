-- ============================================
-- Database: Certificate Management System
-- Description: Manages internship and course certificates
-- ============================================

-- Create Database
CREATE DATABASE IF NOT EXISTS certificate_management_system;
USE certificate_management_system;

-- ============================================
-- Table: admins
-- Description: Stores admin user credentials
-- ============================================
CREATE TABLE admins (
  admin_id INT PRIMARY KEY AUTO_INCREMENT COMMENT 'Unique admin identifier',
  username VARCHAR(100) UNIQUE NOT NULL COMMENT 'Admin username for login',
  password VARCHAR(255) NOT NULL COMMENT 'Bcrypt hashed password',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Account creation timestamp'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: interns
-- Description: Stores intern information and credentials
-- ============================================
CREATE TABLE interns (
  intern_id INT PRIMARY KEY AUTO_INCREMENT COMMENT 'Unique intern identifier',
  name VARCHAR(255) NOT NULL COMMENT 'Full name of the intern',
  email VARCHAR(255) UNIQUE NOT NULL COMMENT 'Email address (used for login)',
  phone VARCHAR(20) COMMENT 'Phone number of the intern',
  domain VARCHAR(255) NOT NULL COMMENT 'Internship domain/field (e.g., Web Development)',
  duration VARCHAR(100) NOT NULL COMMENT 'Internship duration (e.g., 3 months)',
  supervisor_name VARCHAR(255) COMMENT 'Name of the internship supervisor',
  password VARCHAR(255) NOT NULL COMMENT 'Bcrypt hashed password',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Registration timestamp'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: templates
-- Description: Stores certificate template images
-- ============================================
CREATE TABLE templates (
  template_id INT PRIMARY KEY AUTO_INCREMENT COMMENT 'Unique template identifier',
  template_name VARCHAR(255) NOT NULL COMMENT 'Descriptive name for the template',
  template_type ENUM('internship', 'course') DEFAULT 'internship' COMMENT 'Type of certificate template',
  image_url VARCHAR(500) NOT NULL COMMENT 'Path to template image file',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Upload timestamp'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: certificates
-- Description: Stores generated internship certificates
-- ============================================
CREATE TABLE certificates (
  certificate_id INT PRIMARY KEY AUTO_INCREMENT COMMENT 'Unique certificate identifier',
  intern_id INT COMMENT 'Reference to intern (nullable for deleted interns)',
  intern_name VARCHAR(255) NOT NULL COMMENT 'Intern name (stored for persistence)',
  template_id INT NOT NULL COMMENT 'Reference to template used',
  cert_unique_id VARCHAR(100) UNIQUE NOT NULL COMMENT 'Public certificate ID for verification',
  domain VARCHAR(255) NOT NULL COMMENT 'Internship domain (copied from intern)',
  duration VARCHAR(100) NOT NULL COMMENT 'Internship duration (copied from intern)',
  issue_date DATE NOT NULL COMMENT 'Certificate issue date',
  pdf_url VARCHAR(500) NOT NULL COMMENT 'Path to generated PDF certificate',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Generation timestamp',
  FOREIGN KEY (intern_id) REFERENCES interns(intern_id) ON DELETE SET NULL,
  FOREIGN KEY (template_id) REFERENCES templates(template_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: courses
-- Description: Stores course information
-- ============================================
CREATE TABLE courses (
  course_id INT PRIMARY KEY AUTO_INCREMENT COMMENT 'Unique course identifier',
  course_name VARCHAR(255) NOT NULL COMMENT 'Name of the course',
  duration VARCHAR(100) NOT NULL COMMENT 'Course duration (e.g., 6 weeks)',
  trainer_name VARCHAR(255) NOT NULL COMMENT 'Name of the course trainer/instructor',
  description TEXT COMMENT 'Detailed course description',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Course creation timestamp'
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Table: course_certificates
-- Description: Stores generated course completion certificates
-- ============================================
CREATE TABLE course_certificates (
  course_cert_id INT PRIMARY KEY AUTO_INCREMENT COMMENT 'Unique course certificate identifier',
  student_name VARCHAR(255) NOT NULL COMMENT 'Name of the student',
  course_id INT COMMENT 'Reference to course (nullable for deleted courses)',
  course_name VARCHAR(255) NOT NULL COMMENT 'Course name (stored for persistence)',
  duration VARCHAR(100) NOT NULL COMMENT 'Course duration (stored for persistence)',
  trainer_name VARCHAR(255) NOT NULL COMMENT 'Trainer name (stored for persistence)',
  template_id INT NOT NULL COMMENT 'Reference to template used',
  cert_unique_id VARCHAR(100) UNIQUE NOT NULL COMMENT 'Public certificate ID for verification',
  issue_date DATE NOT NULL COMMENT 'Certificate issue date',
  pdf_url VARCHAR(500) NOT NULL COMMENT 'Path to generated PDF certificate',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP COMMENT 'Generation timestamp',
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE SET NULL,
  FOREIGN KEY (template_id) REFERENCES templates(template_id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================
-- Indexes for Performance Optimization
-- ============================================
CREATE INDEX idx_intern_email ON interns(email) COMMENT 'Fast lookup for login';
CREATE INDEX idx_cert_unique_id ON certificates(cert_unique_id) COMMENT 'Fast certificate verification';
CREATE INDEX idx_intern_id ON certificates(intern_id) COMMENT 'Fast lookup of intern certificates';
CREATE INDEX idx_course_cert_unique_id ON course_certificates(cert_unique_id) COMMENT 'Fast course certificate verification';
CREATE INDEX idx_course_id ON course_certificates(course_id) COMMENT 'Fast lookup of course certificates';
CREATE INDEX idx_template_type ON templates(template_type) COMMENT 'Fast filtering by template type';
