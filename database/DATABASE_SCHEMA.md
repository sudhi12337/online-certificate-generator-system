# Database Schema Documentation

## Database Name
**certificate_management_system**

## Overview
This database manages both internship certificates and course completion certificates with a unified template system.

---

## Tables

### 1. admins
Stores administrator credentials for system access.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| admin_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique admin identifier |
| username | VARCHAR(100) | UNIQUE, NOT NULL | Admin username for login |
| password | VARCHAR(255) | NOT NULL | Bcrypt hashed password |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation timestamp |

**Indexes:** None (username is unique)

---

### 2. interns
Stores intern information and login credentials.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| intern_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique intern identifier |
| name | VARCHAR(255) | NOT NULL | Full name of the intern |
| email | VARCHAR(255) | UNIQUE, NOT NULL | Email address (used for login) |
| domain | VARCHAR(255) | NOT NULL | Internship domain/field (e.g., Web Development) |
| duration | VARCHAR(100) | NOT NULL | Internship duration (e.g., 3 months) |
| password | VARCHAR(255) | NOT NULL | Bcrypt hashed password |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Registration timestamp |

**Indexes:**
- `idx_intern_email` on `email` - Fast lookup for login

---

### 3. templates
Stores certificate template images for both internship and course certificates.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| template_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique template identifier |
| template_name | VARCHAR(255) | NOT NULL | Descriptive name for the template |
| template_type | ENUM('internship', 'course') | DEFAULT 'internship' | Type of certificate template |
| image_url | VARCHAR(500) | NOT NULL | Path to template image file |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Upload timestamp |

**Indexes:**
- `idx_template_type` on `template_type` - Fast filtering by template type

---

### 4. certificates
Stores generated internship certificates.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| certificate_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique certificate identifier |
| intern_id | INT | NOT NULL, FOREIGN KEY | Reference to intern |
| template_id | INT | NOT NULL, FOREIGN KEY | Reference to template used |
| cert_unique_id | VARCHAR(100) | UNIQUE, NOT NULL | Public certificate ID for verification |
| domain | VARCHAR(255) | NOT NULL | Internship domain (copied from intern) |
| duration | VARCHAR(100) | NOT NULL | Internship duration (copied from intern) |
| issue_date | DATE | NOT NULL | Certificate issue date |
| pdf_url | VARCHAR(500) | NOT NULL | Path to generated PDF certificate |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Generation timestamp |

**Foreign Keys:**
- `intern_id` → `interns(intern_id)` ON DELETE CASCADE
- `template_id` → `templates(template_id)` ON DELETE CASCADE

**Indexes:**
- `idx_cert_unique_id` on `cert_unique_id` - Fast certificate verification
- `idx_intern_id` on `intern_id` - Fast lookup of intern certificates

---

### 5. courses
Stores course information.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| course_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique course identifier |
| course_name | VARCHAR(255) | NOT NULL | Name of the course |
| duration | VARCHAR(100) | NOT NULL | Course duration (e.g., 6 weeks) |
| trainer_name | VARCHAR(255) | NOT NULL | Name of the course trainer/instructor |
| description | TEXT | NULL | Detailed course description |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Course creation timestamp |

**Indexes:** None

---

### 6. course_certificates
Stores generated course completion certificates.

| Field | Type | Constraints | Description |
|-------|------|-------------|-------------|
| course_cert_id | INT | PRIMARY KEY, AUTO_INCREMENT | Unique course certificate identifier |
| student_name | VARCHAR(255) | NOT NULL | Name of the student |
| course_id | INT | NOT NULL, FOREIGN KEY | Reference to course |
| template_id | INT | NOT NULL, FOREIGN KEY | Reference to template used |
| cert_unique_id | VARCHAR(100) | UNIQUE, NOT NULL | Public certificate ID for verification |
| issue_date | DATE | NOT NULL | Certificate issue date |
| pdf_url | VARCHAR(500) | NOT NULL | Path to generated PDF certificate |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Generation timestamp |

**Foreign Keys:**
- `course_id` → `courses(course_id)` ON DELETE CASCADE
- `template_id` → `templates(template_id)` ON DELETE CASCADE

**Indexes:**
- `idx_course_cert_unique_id` on `cert_unique_id` - Fast course certificate verification
- `idx_course_id` on `course_id` - Fast lookup of course certificates

---

## Relationships

```
admins (standalone)

interns ──┐
          ├──> certificates ──> templates
          │
courses ──┤
          └──> course_certificates ──> templates
```

### Key Relationships:
1. **Interns → Certificates**: One-to-many (one intern can have multiple certificates)
2. **Courses → Course Certificates**: One-to-many (one course can have multiple certificates)
3. **Templates → Certificates**: One-to-many (one template can be used for multiple certificates)
4. **Templates → Course Certificates**: One-to-many (one template can be used for multiple course certificates)

---

## Certificate ID Format

### Internship Certificates
Format: `CERT-{YEAR}-{UUID}`
Example: `CERT-2026-A1B2C3D4`

### Course Certificates
Format: `COURSE-{YEAR}-{UUID}`
Example: `COURSE-2026-E5F6G7H8`

---

## Setup Instructions

1. **Create Database:**
   ```bash
   mysql -u root -p < database/schema.sql
   ```

2. **Seed Sample Data (Optional):**
   ```bash
   mysql -u root -p < database/seed.sql
   ```

3. **Update Environment Variables:**
   ```env
   DB_NAME=certificate_management_system
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_password
   ```

---

## Migration from Old Database

If upgrading from `internship_certificate_db`:

1. Export existing data
2. Update database name in `.env`
3. Run migration script:
   ```bash
   mysql -u root -p < database/add-course-module.sql
   ```

---

## Security Notes

- All passwords are hashed using bcrypt with 10 rounds
- Foreign keys use CASCADE delete to maintain referential integrity
- Email fields are unique to prevent duplicate accounts
- Certificate IDs are unique for verification purposes

---

## Performance Optimization

The schema includes strategic indexes on:
- Email fields for fast login lookups
- Certificate unique IDs for fast verification
- Foreign keys for efficient joins
- Template types for filtering

---

## Character Set & Collation

All tables use:
- **Engine:** InnoDB (supports transactions and foreign keys)
- **Character Set:** utf8mb4 (full Unicode support)
- **Collation:** utf8mb4_unicode_ci (case-insensitive Unicode)
