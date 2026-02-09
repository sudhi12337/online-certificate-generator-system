-- ============================================
-- Migration: Update schema for full CRUD operations
-- Description: Adds fields and modifies constraints to support admin management
-- ============================================

USE certificate_management_system;

-- Step 1: Add new fields to interns table
ALTER TABLE interns 
ADD COLUMN phone VARCHAR(20) COMMENT 'Phone number of the intern' AFTER email;

ALTER TABLE interns 
ADD COLUMN supervisor_name VARCHAR(255) COMMENT 'Name of the internship supervisor' AFTER duration;

-- Step 2: Modify certificates table to preserve data after intern deletion
-- First, drop the existing foreign key constraint
ALTER TABLE certificates DROP FOREIGN KEY certificates_ibfk_1;

-- Add intern_name column
ALTER TABLE certificates 
ADD COLUMN intern_name VARCHAR(255) AFTER intern_id;

-- Update existing records to populate intern_name
UPDATE certificates c
JOIN interns i ON c.intern_id = i.intern_id
SET c.intern_name = i.name;

-- Make intern_name NOT NULL after populating
ALTER TABLE certificates 
MODIFY COLUMN intern_name VARCHAR(255) NOT NULL COMMENT 'Intern name (stored for persistence)';

-- Make intern_id nullable
ALTER TABLE certificates 
MODIFY COLUMN intern_id INT COMMENT 'Reference to intern (nullable for deleted interns)';

-- Re-add foreign key with ON DELETE SET NULL
ALTER TABLE certificates 
ADD CONSTRAINT certificates_ibfk_1 
FOREIGN KEY (intern_id) REFERENCES interns(intern_id) ON DELETE SET NULL;

-- Step 3: Modify course_certificates table to preserve data after course deletion
-- First, drop the existing foreign key constraint
ALTER TABLE course_certificates DROP FOREIGN KEY course_certificates_ibfk_1;

-- Add course detail columns
ALTER TABLE course_certificates 
ADD COLUMN course_name VARCHAR(255) AFTER course_id,
ADD COLUMN duration VARCHAR(100) AFTER course_name,
ADD COLUMN trainer_name VARCHAR(255) AFTER duration;

-- Update existing records to populate course details
UPDATE course_certificates cc
JOIN courses c ON cc.course_id = c.course_id
SET cc.course_name = c.course_name,
    cc.duration = c.duration,
    cc.trainer_name = c.trainer_name;

-- Make course detail columns NOT NULL after populating
ALTER TABLE course_certificates 
MODIFY COLUMN course_name VARCHAR(255) NOT NULL COMMENT 'Course name (stored for persistence)',
MODIFY COLUMN duration VARCHAR(100) NOT NULL COMMENT 'Course duration (stored for persistence)',
MODIFY COLUMN trainer_name VARCHAR(255) NOT NULL COMMENT 'Trainer name (stored for persistence)';

-- Make course_id nullable
ALTER TABLE course_certificates 
MODIFY COLUMN course_id INT COMMENT 'Reference to course (nullable for deleted courses)';

-- Re-add foreign key with ON DELETE SET NULL
ALTER TABLE course_certificates 
ADD CONSTRAINT course_certificates_ibfk_1 
FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE SET NULL;
