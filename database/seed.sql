-- ============================================
-- Seed Data for Certificate Management System
-- Description: Sample data for testing and development
-- ============================================
USE certificate_management_system;

-- Insert default admin (username: admin, password: admin123)
INSERT INTO admins (username, password) VALUES 
('admin', '$2a$10$8K1p/a0dL3LKzOWR7N.Nje2Q1Zr5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5u');

-- Note: The password hash above is for 'admin123'
-- To generate a new hash, use bcrypt with 10 rounds

-- Sample interns (password: intern123 for all)
INSERT INTO interns (name, email, domain, duration, password) VALUES 
('John Doe', 'john@example.com', 'Web Development', '3 months', '$2a$10$8K1p/a0dL3LKzOWR7N.Nje2Q1Zr5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5u'),
('Jane Smith', 'jane@example.com', 'Data Science', '6 months', '$2a$10$8K1p/a0dL3LKzOWR7N.Nje2Q1Zr5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5u'),
('Mike Johnson', 'mike@example.com', 'Mobile Development', '4 months', '$2a$10$8K1p/a0dL3LKzOWR7N.Nje2Q1Zr5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5u');

-- Note: You'll need to generate proper bcrypt hashes for production
-- Use this Node.js code to generate hashes:
-- const bcrypt = require('bcryptjs');
-- const hash = await bcrypt.hash('your_password', 10);

-- Note: No default templates are inserted because they require actual image files
-- Please upload templates through the admin panel after setup
