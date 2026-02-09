-- ============================================
-- Migration Script: Add Course Certificate Module
-- Description: Adds course management functionality to existing database
-- Run this on your existing database if upgrading from internship-only version
-- ============================================

USE certificate_management_system;

-- Add template_type column to templates table
ALTER TABLE templates 
ADD COLUMN template_type ENUM('internship', 'course') DEFAULT 'internship' AFTER template_name;

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  course_id INT PRIMARY KEY AUTO_INCREMENT,
  course_name VARCHAR(255) NOT NULL,
  duration VARCHAR(100) NOT NULL,
  trainer_name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create course_certificates table
CREATE TABLE IF NOT EXISTS course_certificates (
  course_cert_id INT PRIMARY KEY AUTO_INCREMENT,
  student_name VARCHAR(255) NOT NULL,
  course_id INT NOT NULL,
  template_id INT NOT NULL,
  cert_unique_id VARCHAR(100) UNIQUE NOT NULL,
  issue_date DATE NOT NULL,
  pdf_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE CASCADE,
  FOREIGN KEY (template_id) REFERENCES templates(template_id) ON DELETE CASCADE
);

-- Add indexes for better performance
CREATE INDEX idx_course_cert_unique_id ON course_certificates(cert_unique_id);
CREATE INDEX idx_course_id ON course_certificates(course_id);

-- Insert sample course data (optional)
INSERT INTO courses (course_name, duration, trainer_name, description) VALUES
('Full Stack Web Development', '8 weeks', 'John Smith', 'Complete web development course covering frontend and backend technologies'),
('Data Science with Python', '6 weeks', 'Sarah Johnson', 'Learn data analysis, visualization, and machine learning with Python'),
('Digital Marketing Fundamentals', '4 weeks', 'Michael Brown', 'Master the basics of digital marketing including SEO, SEM, and social media');

SELECT 'Course module tables created successfully!' as Status;
