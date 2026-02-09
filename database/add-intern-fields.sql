-- ============================================
-- Migration: Add phone and supervisor_name to interns table
-- Description: Adds new fields for enhanced intern management
-- ============================================

USE certificate_management_system;

-- Add phone field
ALTER TABLE interns 
ADD COLUMN phone VARCHAR(20) COMMENT 'Phone number of the intern' AFTER email;

-- Add supervisor_name field
ALTER TABLE interns 
ADD COLUMN supervisor_name VARCHAR(255) COMMENT 'Name of the internship supervisor' AFTER duration;
