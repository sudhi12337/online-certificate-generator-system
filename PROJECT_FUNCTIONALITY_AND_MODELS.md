# 📋 Project Functionality and Models - Complete Documentation

## 🎯 Project Overview

**Name**: Certificate Management System  
**Type**: Full-Stack Web Application  
**Purpose**: Generate, manage, and verify digital certificates for internships and courses  
**Architecture**: MERN Stack (MySQL, Express, React, Node.js)

---

## 📊 Database Models (Schema)

### 1. **Admins Table**
```sql
CREATE TABLE admins (
  admin_id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

**Purpose**: Store admin user credentials  
**Fields**:
- `admin_id`: Unique identifier
- `username`: Admin login username
- `password`: Bcrypt hashed password
- `created_at`: Account creation timestamp

---

### 2. **Interns Table**
```sql
CREATE TABLE interns (
  intern_id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20),
  domain VARCHAR(255) NOT NULL,
  duration VARCHAR(100) NOT NULL,
  supervisor_name VARCHAR(255),
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

**Purpose**: Store intern information and credentials  
**Fields**:
- `intern_id`: Unique identifier
- `name`: Full name of intern
- `email`: Email address (used for login)
- `phone`: Contact number
- `domain`: Internship field (e.g., Web Development)
- `duration`: Internship duration (e.g., 3 months)
- `supervisor_name`: Name of supervisor
- `password`: Bcrypt hashed password
- `created_at`: Registration timestamp

---

### 3. **Templates Table**
```sql
CREATE TABLE templates (
  template_id INT PRIMARY KEY AUTO_INCREMENT,
  template_name VARCHAR(255) NOT NULL,
  template_type ENUM('internship', 'course') DEFAULT 'internship',
  image_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

**Purpose**: Store certificate template images  
**Fields**:
- `template_id`: Unique identifier
- `template_name`: Descriptive name
- `template_type`: Type of certificate (internship/course)
- `image_url`: Path to template image file
- `created_at`: Upload timestamp

---

### 4. **Certificates Table** (Internship)
```sql
CREATE TABLE certificates (
  certificate_id INT PRIMARY KEY AUTO_INCREMENT,
  intern_id INT,
  intern_name VARCHAR(255) NOT NULL,
  template_id INT NOT NULL,
  cert_unique_id VARCHAR(100) UNIQUE NOT NULL,
  domain VARCHAR(255) NOT NULL,
  duration VARCHAR(100) NOT NULL,
  issue_date DATE NOT NULL,
  pdf_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (intern_id) REFERENCES interns(intern_id) ON DELETE SET NULL,
  FOREIGN KEY (template_id) REFERENCES templates(template_id) ON DELETE CASCADE
)
```

**Purpose**: Store generated internship certificates  
**Fields**:
- `certificate_id`: Unique identifier
- `intern_id`: Reference to intern (nullable)
- `intern_name`: Intern name (stored for persistence)
- `template_id`: Reference to template used
- `cert_unique_id`: Public certificate ID (e.g., CERT-2026-ABC12345)
- `domain`: Internship domain
- `duration`: Internship duration
- `issue_date`: Certificate issue date
- `pdf_url`: Path to generated PDF
- `created_at`: Generation timestamp

---

### 5. **Courses Table**
```sql
CREATE TABLE courses (
  course_id INT PRIMARY KEY AUTO_INCREMENT,
  course_name VARCHAR(255) NOT NULL,
  duration VARCHAR(100) NOT NULL,
  trainer_name VARCHAR(255) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
)
```

**Purpose**: Store course information  
**Fields**:
- `course_id`: Unique identifier
- `course_name`: Name of the course
- `duration`: Course duration (e.g., 6 weeks)
- `trainer_name`: Name of trainer/instructor
- `description`: Detailed course description
- `created_at`: Course creation timestamp

---

### 6. **Course Certificates Table**
```sql
CREATE TABLE course_certificates (
  course_cert_id INT PRIMARY KEY AUTO_INCREMENT,
  student_name VARCHAR(255) NOT NULL,
  course_id INT,
  course_name VARCHAR(255) NOT NULL,
  duration VARCHAR(100) NOT NULL,
  trainer_name VARCHAR(255) NOT NULL,
  template_id INT NOT NULL,
  cert_unique_id VARCHAR(100) UNIQUE NOT NULL,
  issue_date DATE NOT NULL,
  pdf_url VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (course_id) REFERENCES courses(course_id) ON DELETE SET NULL,
  FOREIGN KEY (template_id) REFERENCES templates(template_id) ON DELETE CASCADE
)
```

**Purpose**: Store generated course completion certificates  
**Fields**:
- `course_cert_id`: Unique identifier
- `student_name`: Name of student
- `course_id`: Reference to course (nullable)
- `course_name`: Course name (stored for persistence)
- `duration`: Course duration
- `trainer_name`: Trainer name
- `template_id`: Reference to template used
- `cert_unique_id`: Public certificate ID
- `issue_date`: Certificate issue date
- `pdf_url`: Path to generated PDF
- `created_at`: Generation timestamp

---

## 🔐 Authentication & Authorization

### Admin Authentication
- **Login**: POST `/api/admin/login`
- **Method**: JWT (JSON Web Token)
- **Password**: Bcrypt hashing
- **Token Storage**: localStorage (client-side)
- **Protected Routes**: All admin routes require token verification

### Intern Authentication
- **Login**: POST `/api/intern/login`
- **Method**: JWT (JSON Web Token)
- **Password**: Bcrypt hashing
- **Token Storage**: localStorage (client-side)
- **Protected Routes**: Intern dashboard and certificate view

### Middleware
```javascript
verifyToken(req, res, next)
```
- Validates JWT token from Authorization header
- Decodes user information
- Protects API endpoints

---

## 🚀 Core Functionalities

### 1. **Admin Management**

#### Login
- **Route**: `/admin/login`
- **API**: POST `/api/admin/login`
- **Function**: Authenticate admin users
- **Input**: username, password
- **Output**: JWT token, admin info
- **Features**:
  - Password validation with bcrypt
  - JWT token generation
  - Error handling for invalid credentials

#### Dashboard Statistics
- **Route**: `/admin/dashboard`
- **API**: GET `/api/admin/stats`
- **Function**: Display system statistics
- **Output**: 
  - Total interns count
  - Total certificates count
  - Total templates count
  - Total courses count
  - Total course certificates count
- **Features**:
  - Real-time data aggregation
  - Quick navigation to all sections

---

### 2. **Intern Management (CRUD)**

#### Add Intern
- **Route**: `/admin/add-intern`
- **API**: POST `/api/intern/add`
- **Function**: Register new intern
- **Input**: name, email, phone, domain, duration, supervisor_name, password
- **Features**:
  - Email uniqueness validation
  - Password hashing with bcrypt
  - Form validation
  - Success/error notifications

#### View All Interns
- **Route**: `/admin/all-interns`
- **API**: GET `/api/intern/all`
- **Function**: Display all registered interns
- **Output**: List of all interns with details
- **Features**:
  - Tabular display
  - Search functionality
  - Pagination support

#### Manage Interns (Update/Delete)
- **Route**: `/admin/manage-interns`
- **API**: 
  - GET `/api/intern/:id` (view)
  - PUT `/api/intern/:id` (update)
  - DELETE `/api/intern/:id` (delete)
- **Function**: Edit or remove intern records
- **Features**:
  - Inline editing
  - Confirmation dialogs for deletion
  - Cascade handling (certificates preserved)

#### Intern Login
- **Route**: `/intern/login`
- **API**: POST `/api/intern/login`
- **Function**: Authenticate intern users
- **Input**: email, password
- **Output**: JWT token, intern info
- **Features**:
  - Email-based login
  - Password validation
  - Token generation

---

### 3. **Course Management (CRUD)**

#### Add Course
- **Route**: `/admin/add-course`
- **API**: POST `/api/course/add`
- **Function**: Create new course
- **Input**: course_name, duration, trainer_name, description
- **Features**:
  - Form validation
  - Success notifications
  - Redirect to course list

#### View All Courses
- **Route**: `/admin/manage-courses`
- **API**: GET `/api/course/all`
- **Function**: Display all courses
- **Output**: List of courses with details
- **Features**:
  - Tabular display
  - Edit/Delete actions
  - Search functionality

#### Update Course
- **API**: PUT `/api/course/:id`
- **Function**: Edit course details
- **Input**: course_name, duration, trainer_name, description
- **Features**:
  - Pre-filled form with existing data
  - Validation
  - Success notifications

#### Delete Course
- **API**: DELETE `/api/course/:id`
- **Function**: Remove course
- **Features**:
  - Confirmation dialog
  - Cascade handling (certificates preserved)
  - Success notifications

---

### 4. **Template Management**

#### Upload Template
- **Route**: `/admin/upload-template`
- **API**: POST `/api/template/upload`
- **Function**: Upload certificate background template
- **Input**: template_name, template_type, image file
- **Features**:
  - File upload with multer
  - Image preview
  - Type selection (internship/course)
  - File validation
  - Storage in `/uploads/templates/`

#### View All Templates
- **Route**: `/admin/all-templates`
- **API**: GET `/api/template/all`
- **Function**: Display all uploaded templates
- **Output**: Grid/list of templates with images
- **Features**:
  - Image thumbnails
  - Template type badges
  - Template name display
  - Upload date

---

### 5. **Certificate Generation**

#### Generate Internship Certificate
- **Route**: `/admin/generate-certificate`
- **API**: POST `/api/certificate/create`
- **Function**: Create internship certificate PDF
- **Input**: intern_id, template_id
- **Process**:
  1. Fetch intern details from database
  2. Fetch template details
  3. Generate unique certificate ID (CERT-YYYY-XXXXXXXX)
  4. Create QR code for verification
  5. Generate PDF with premium design
  6. Save PDF to `/uploads/certificates/`
  7. Store certificate record in database
- **Output**: PDF file path, certificate ID
- **Features**:
  - Premium PDF design with:
    - Triple-layered borders
    - Decorative corners
    - Professional fonts
    - Gold accents
    - Signature sections
    - QR code with frame
  - Unique certificate ID generation
  - QR code for verification
  - Template overlay support

#### Generate Course Certificate
- **Route**: `/admin/all-course-certificates` (via form)
- **API**: POST `/api/course-certificate/create`
- **Function**: Create course completion certificate PDF
- **Input**: student_name, course_id, template_id
- **Process**:
  1. Fetch course details
  2. Fetch template details
  3. Generate unique certificate ID
  4. Create QR code
  5. Generate PDF with premium design
  6. Save PDF and database record
- **Output**: PDF file path, certificate ID
- **Features**:
  - Similar premium design as internship certificates
  - Bronze/brown color scheme
  - Trainer name included
  - Course-specific layout

---

### 6. **Certificate Viewing**

#### View All Internship Certificates
- **Route**: `/admin/certificates`
- **API**: GET `/api/certificate/all`
- **Function**: Display all generated internship certificates
- **Output**: List with details
- **Features**:
  - Certificate ID
  - Intern name
  - Domain
  - Issue date
  - Download PDF button
  - View details

#### View All Course Certificates
- **Route**: `/admin/all-course-certificates`
- **API**: GET `/api/course-certificate/all`
- **Function**: Display all course certificates
- **Output**: List with details
- **Features**:
  - Certificate ID
  - Student name
  - Course name
  - Trainer name
  - Issue date
  - Download PDF button

#### Intern View Certificate
- **Route**: `/intern/certificate`
- **API**: GET `/api/certificate/intern/:internId`
- **Function**: Intern views their own certificate
- **Output**: Certificate details with premium preview
- **Features**:
  - Premium gradient card design
  - Certificate details with icons
  - Live QR code preview (200x200px)
  - Download PDF button
  - View PDF button
  - QR code persists after refresh
  - Information banner

#### Student Search Certificates
- **Route**: `/student/certificates`
- **API**: GET `/api/course-certificate/all` (filtered)
- **Function**: Students search for their course certificates
- **Input**: student_name (search)
- **Output**: Matching certificates
- **Features**:
  - Name-based search
  - Multiple certificates support
  - Download buttons
  - Certificate details display

---

### 7. **Certificate Verification**

#### Public Verification
- **Route**: `/verify` or `/verify/:certId`
- **API**: GET `/api/certificate/verify/:certId`
- **Function**: Verify certificate authenticity
- **Input**: Certificate ID (manual or QR scan)
- **Process**:
  1. Check internship certificates table
  2. If not found, check course certificates table
  3. Return certificate details if valid
- **Output**: 
  - Valid: Certificate details (name, domain/course, date, etc.)
  - Invalid: "Certificate not found" message
- **Features**:
  - QR code scanning support
  - Manual ID entry
  - Public access (no authentication required)
  - Displays certificate type (internship/course)
  - Shows all certificate details
  - Verification status badge

---

### 8. **Demo Mode**

#### Toggle Demo Mode
- **Component**: `<DemoModeToggle />`
- **Function**: Switch between real and demo data
- **Features**:
  - Floating toggle button
  - localStorage persistence
  - Mock data for testing
  - No database required in demo mode
  - All features functional with mock data

#### Mock Data
- **File**: `client/src/utils/mockData.js`
- **Includes**:
  - Mock interns
  - Mock certificates
  - Mock templates
  - Mock courses
  - Mock course certificates
  - Mock statistics

---

## 🔄 API Endpoints Summary

### Admin Routes (`/api/admin`)
| Method | Endpoint | Function | Auth |
|--------|----------|----------|------|
| POST | `/login` | Admin login | No |
| GET | `/stats` | Get dashboard statistics | Yes |

### Intern Routes (`/api/intern`)
| Method | Endpoint | Function | Auth |
|--------|----------|----------|------|
| POST | `/login` | Intern login | No |
| POST | `/add` | Add new intern | Yes |
| GET | `/all` | Get all interns | Yes |
| GET | `/:id` | Get intern by ID | Yes |
| PUT | `/:id` | Update intern | Yes |
| DELETE | `/:id` | Delete intern | Yes |

### Template Routes (`/api/template`)
| Method | Endpoint | Function | Auth |
|--------|----------|----------|------|
| POST | `/upload` | Upload template | Yes |
| GET | `/all` | Get all templates | Yes |

### Certificate Routes (`/api/certificate`)
| Method | Endpoint | Function | Auth |
|--------|----------|----------|------|
| POST | `/create` | Generate certificate | Yes |
| GET | `/all` | Get all certificates | Yes |
| GET | `/:id` | Get certificate by ID | Yes |
| GET | `/intern/:internId` | Get intern's certificate | Yes |
| GET | `/verify/:certId` | Verify certificate | No |

### Course Routes (`/api/course`)
| Method | Endpoint | Function | Auth |
|--------|----------|----------|------|
| POST | `/add` | Add new course | Yes |
| GET | `/all` | Get all courses | Yes |
| GET | `/:id` | Get course by ID | Yes |
| PUT | `/:id` | Update course | Yes |
| DELETE | `/:id` | Delete course | Yes |

### Course Certificate Routes (`/api/course-certificate`)
| Method | Endpoint | Function | Auth |
|--------|----------|----------|------|
| POST | `/create` | Generate course certificate | Yes |
| GET | `/all` | Get all course certificates | Yes |
| GET | `/:id` | Get certificate by ID | Yes |
| GET | `/verify/:certId` | Verify course certificate | No |

---

## 🎨 Frontend Routes

### Public Routes
| Route | Component | Description |
|-------|-----------|-------------|
| `/` | Redirect to `/verify` | Home page |
| `/verify` | VerifyCertificate | Certificate verification page |
| `/verify/:certId` | VerifyCertificate | Direct verification with ID |
| `/admin/login` | AdminLogin | Admin login page |
| `/intern/login` | InternLogin | Intern login page |
| `/student/certificates` | StudentCertificates | Student certificate search |

### Admin Routes (Protected)
| Route | Component | Description |
|-------|-----------|-------------|
| `/admin/dashboard` | AdminDashboard | Admin dashboard with stats |
| `/admin/add-intern` | AddIntern | Add new intern form |
| `/admin/all-interns` | AllInterns | View all interns |
| `/admin/manage-interns` | ManageInterns | Edit/Delete interns |
| `/admin/add-course` | AddCourse | Add new course form |
| `/admin/manage-courses` | ManageCourses | Edit/Delete courses |
| `/admin/upload-template` | UploadTemplate | Upload certificate template |
| `/admin/all-templates` | AllTemplates | View all templates |
| `/admin/generate-certificate` | GenerateCertificate | Generate internship certificate |
| `/admin/certificates` | CertificatesList | View all internship certificates |
| `/admin/all-course-certificates` | AllCourseCertificates | View/Generate course certificates |

### Intern Routes (Protected)
| Route | Component | Description |
|-------|-----------|-------------|
| `/intern/dashboard` | InternDashboard | Intern dashboard |
| `/intern/certificate` | MyCertificate | View own certificate |

---

## 🛠️ Technical Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MySQL
- **ORM**: mysql2 (direct queries)
- **Authentication**: JWT (jsonwebtoken)
- **Password Hashing**: bcrypt
- **File Upload**: multer
- **PDF Generation**: pdfkit
- **QR Code**: qrcode
- **Environment**: dotenv

### Frontend
- **Framework**: React 18
- **Routing**: react-router-dom v6
- **HTTP Client**: axios
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **QR Code**: qrcode (client-side)

### Database
- **Type**: MySQL
- **Connection**: mysql2 pool
- **Indexes**: Optimized for fast lookups
- **Foreign Keys**: Cascade and SET NULL handling

---

## 📁 Project Structure

```
project/
├── client/                      # Frontend React application
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── InternLayout.jsx
│   │   │   └── DemoModeToggle.jsx
│   │   ├── pages/               # Page components
│   │   │   ├── AdminLogin.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── AddIntern.jsx
│   │   │   ├── AllInterns.jsx
│   │   │   ├── ManageInterns.jsx
│   │   │   ├── AddCourse.jsx
│   │   │   ├── ManageCourses.jsx
│   │   │   ├── UploadTemplate.jsx
│   │   │   ├── AllTemplates.jsx
│   │   │   ├── GenerateCertificate.jsx
│   │   │   ├── CertificatesList.jsx
│   │   │   ├── AllCourseCertificates.jsx
│   │   │   ├── InternLogin.jsx
│   │   │   ├── InternDashboard.jsx
│   │   │   ├── MyCertificate.jsx
│   │   │   ├── StudentCertificates.jsx
│   │   │   └── VerifyCertificate.jsx
│   │   ├── utils/               # Utility functions
│   │   │   ├── api.js           # Axios configuration
│   │   │   ├── demoMode.js      # Demo mode utilities
│   │   │   └── mockData.js      # Mock data for demo
│   │   ├── App.jsx              # Main app component
│   │   └── index.css            # Global styles
│   ├── package.json
│   └── vite.config.js
│
├── server/                      # Backend Node.js application
│   ├── controllers/             # Business logic
│   │   ├── adminController.js
│   │   ├── internController.js
│   │   ├── templateController.js
│   │   ├── certificateController.js
│   │   ├── courseController.js
│   │   └── courseCertificateController.js
│   ├── routes/                  # API routes
│   │   ├── adminRoutes.js
│   │   ├── internRoutes.js
│   │   ├── templateRoutes.js
│   │   ├── certificateRoutes.js
│   │   ├── courseRoutes.js
│   │   └── courseCertificateRoutes.js
│   ├── middleware/              # Custom middleware
│   │   └── auth.js              # JWT verification
│   ├── utils/                   # Utility functions
│   │   └── pdfGenerator.js      # PDF generation logic
│   ├── db/                      # Database connection
│   │   └── connection.js
│   ├── uploads/                 # File storage
│   │   ├── templates/           # Certificate templates
│   │   └── certificates/        # Generated PDFs
│   ├── .env                     # Environment variables
│   ├── server.js                # Main server file
│   └── package.json
│
├── database/                    # Database scripts
│   ├── schema.sql               # Database schema
│   ├── seed.sql                 # Sample data
│   ├── create-admin.js          # Admin creation script
│   ├── add-course-module.sql    # Course module migration
│   └── update-for-crud.sql      # CRUD updates
│
└── Documentation files          # Project documentation
```

---

## 🔑 Key Features

### 1. **Dual Certificate System**
- Internship certificates
- Course completion certificates
- Different designs and color schemes
- Separate management workflows

### 2. **Premium PDF Design**
- Triple-layered elegant borders
- Decorative corner ornaments
- Professional typography
- Gold accent elements
- Signature sections
- QR code with frame
- High-resolution output

### 3. **QR Code Verification**
- Embedded in PDF
- Scannable with any QR reader
- Links to verification page
- Public verification (no login required)
- Displays full certificate details

### 4. **Role-Based Access**
- **Admin**: Full system access
- **Intern**: View own certificate only
- **Public**: Certificate verification only

### 5. **CRUD Operations**
- Complete intern management
- Complete course management
- Template management
- Certificate management

### 6. **Demo Mode**
- Test without database
- Mock data for all features
- Toggle on/off easily
- Perfect for demonstrations

### 7. **Security Features**
- JWT authentication
- Bcrypt password hashing
- Protected API routes
- Token verification middleware
- Secure file uploads

### 8. **User Experience**
- Responsive design
- Intuitive navigation
- Success/error notifications
- Loading states
- Form validation
- Search functionality

---

## 📊 Data Flow

### Certificate Generation Flow
```
1. Admin selects intern/student and template
2. System fetches data from database
3. Generate unique certificate ID
4. Create QR code with verification URL
5. Generate PDF with premium design
6. Save PDF to file system
7. Store certificate record in database
8. Return success with certificate details
```

### Verification Flow
```
1. User scans QR code or enters certificate ID
2. System searches internship certificates
3. If not found, searches course certificates
4. If found, display certificate details
5. If not found, show "Invalid certificate"
```

### Authentication Flow
```
1. User submits login credentials
2. System validates credentials
3. If valid, generate JWT token
4. Return token to client
5. Client stores token in localStorage
6. Client includes token in API requests
7. Server verifies token for protected routes
```

---

## 🎯 Use Cases

### Admin Use Cases
1. Login to admin panel
2. Add new interns
3. Manage intern records (view, edit, delete)
4. Add new courses
5. Manage course records
6. Upload certificate templates
7. Generate internship certificates
8. Generate course certificates
9. View all certificates
10. View system statistics

### Intern Use Cases
1. Login with email and password
2. View dashboard
3. View own certificate
4. Download certificate PDF
5. See QR code for verification

### Student Use Cases
1. Search for certificates by name
2. View certificate details
3. Download certificate PDF

### Public Use Cases
1. Verify certificate authenticity
2. Scan QR code
3. Enter certificate ID manually
4. View certificate details

---

## 🔒 Security Considerations

### Implemented
- ✅ Password hashing with bcrypt
- ✅ JWT token authentication
- ✅ Protected API routes
- ✅ Token verification middleware
- ✅ Secure file uploads
- ✅ SQL injection prevention (parameterized queries)
- ✅ CORS configuration

### Best Practices
- Passwords never stored in plain text
- Tokens expire after set time
- Sensitive routes require authentication
- File uploads validated
- Database queries parameterized

---

## 📈 Scalability Features

1. **Database Indexes**: Fast lookups for certificates and interns
2. **Foreign Keys**: Data integrity with cascade handling
3. **Modular Architecture**: Easy to add new features
4. **API-based**: Frontend and backend decoupled
5. **File Storage**: Organized directory structure
6. **Mock Data**: Demo mode for testing

---

## 🎉 Summary

This is a **comprehensive certificate management system** with:

- ✅ **6 Database Models** (admins, interns, templates, certificates, courses, course_certificates)
- ✅ **30+ API Endpoints** (admin, intern, template, certificate, course operations)
- ✅ **20+ Frontend Routes** (admin, intern, public pages)
- ✅ **Dual Certificate System** (internship + course)
- ✅ **Premium PDF Design** (award-style certificates)
- ✅ **QR Code Verification** (public verification system)
- ✅ **Complete CRUD** (interns, courses, templates, certificates)
- ✅ **Role-Based Access** (admin, intern, public)
- ✅ **Demo Mode** (testing without database)
- ✅ **Security** (JWT, bcrypt, protected routes)

**Perfect for**: Educational institutions, training centers, corporate internship programs, certification courses
