# 🏗️ System Architecture Diagram

## 📊 Complete System Overview

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                          CERTIFICATE MANAGEMENT SYSTEM                       │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                              FRONTEND (React)                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │   PUBLIC     │  │    ADMIN     │  │    INTERN    │                      │
│  │   ROUTES     │  │   ROUTES     │  │   ROUTES     │                      │
│  └──────────────┘  └──────────────┘  └──────────────┘                      │
│        │                  │                  │                               │
│        ├─ /verify         ├─ /admin/login   ├─ /intern/login               │
│        ├─ /verify/:id     ├─ /dashboard     ├─ /dashboard                  │
│        └─ /student/...    ├─ /add-intern    └─ /certificate                │
│                           ├─ /manage-interns                                │
│                           ├─ /add-course                                    │
│                           ├─ /manage-courses                                │
│                           ├─ /upload-template                               │
│                           ├─ /generate-certificate                          │
│                           └─ /certificates                                  │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │                      AXIOS API CLIENT                              │    │
│  │  - JWT Token Management                                            │    │
│  │  - Request/Response Interceptors                                   │    │
│  │  - Error Handling                                                  │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │ HTTP/HTTPS
                                   │ REST API
                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND (Node.js + Express)                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │                         MIDDLEWARE LAYER                           │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │    │
│  │  │   CORS   │  │   JSON   │  │  Multer  │  │   Auth   │          │    │
│  │  │  Config  │  │  Parser  │  │  Upload  │  │  Verify  │          │    │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘          │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │                          API ROUTES                                │    │
│  │                                                                    │    │
│  │  /api/admin              /api/intern           /api/template      │    │
│  │  ├─ POST /login          ├─ POST /login        ├─ POST /upload   │    │
│  │  └─ GET /stats           ├─ POST /add          └─ GET /all       │    │
│  │                          ├─ GET /all                              │    │
│  │  /api/certificate        ├─ GET /:id                              │    │
│  │  ├─ POST /create         ├─ PUT /:id                              │    │
│  │  ├─ GET /all             └─ DELETE /:id                           │    │
│  │  ├─ GET /:id                                                      │    │
│  │  ├─ GET /intern/:id      /api/course                              │    │
│  │  └─ GET /verify/:id      ├─ POST /add                             │    │
│  │                          ├─ GET /all                              │    │
│  │  /api/course-certificate ├─ GET /:id                              │    │
│  │  ├─ POST /create         ├─ PUT /:id                              │    │
│  │  ├─ GET /all             └─ DELETE /:id                           │    │
│  │  ├─ GET /:id                                                      │    │
│  │  └─ GET /verify/:id                                               │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │                         CONTROLLERS                                │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │    │
│  │  │    Admin     │  │    Intern    │  │   Template   │            │    │
│  │  │  Controller  │  │  Controller  │  │  Controller  │            │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘            │    │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐            │    │
│  │  │ Certificate  │  │    Course    │  │Course Cert   │            │    │
│  │  │  Controller  │  │  Controller  │  │  Controller  │            │    │
│  │  └──────────────┘  └──────────────┘  └──────────────┘            │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│  ┌────────────────────────────────────────────────────────────────────┐    │
│  │                          UTILITIES                                 │    │
│  │  ┌──────────────────┐  ┌──────────────────┐                       │    │
│  │  │  PDF Generator   │  │   QR Code Gen    │                       │    │
│  │  │  - pdfkit        │  │   - qrcode       │                       │    │
│  │  │  - Premium       │  │   - Verification │                       │    │
│  │  │    Design        │  │     URLs         │                       │    │
│  │  └──────────────────┘  └──────────────────┘                       │    │
│  │  ┌──────────────────┐  ┌──────────────────┐                       │    │
│  │  │   JWT Utils      │  │   Bcrypt Hash    │                       │    │
│  │  │  - Token Gen     │  │   - Password     │                       │    │
│  │  │  - Verification  │  │     Hashing      │                       │    │
│  │  └──────────────────┘  └──────────────────┘                       │    │
│  └────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
└──────────────────────────────────┬───────────────────────────────────────────┘
                                   │ MySQL2 Pool
                                   │ Connection
                                   ▼
┌─────────────────────────────────────────────────────────────────────────────┐
│                            DATABASE (MySQL)                                  │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐                      │
│  │    admins    │  │   interns    │  │  templates   │                      │
│  ├──────────────┤  ├──────────────┤  ├──────────────┤                      │
│  │ admin_id PK  │  │ intern_id PK │  │template_id PK│                      │
│  │ username     │  │ name         │  │template_name │                      │
│  │ password     │  │ email        │  │template_type │                      │
│  │ created_at   │  │ phone        │  │ image_url    │                      │
│  └──────────────┘  │ domain       │  │ created_at   │                      │
│                    │ duration     │  └──────────────┘                      │
│                    │ supervisor   │                                         │
│                    │ password     │                                         │
│                    │ created_at   │                                         │
│                    └──────────────┘                                         │
│                                                                              │
│  ┌──────────────────────────────┐  ┌──────────────────────────────┐        │
│  │       certificates           │  │         courses              │        │
│  ├──────────────────────────────┤  ├──────────────────────────────┤        │
│  │ certificate_id PK            │  │ course_id PK                 │        │
│  │ intern_id FK ───────────────┐│  │ course_name                  │        │
│  │ intern_name                 ││  │ duration                     │        │
│  │ template_id FK ─────────────┼┼─▶│ trainer_name                 │        │
│  │ cert_unique_id              ││  │ description                  │        │
│  │ domain                      ││  │ created_at                   │        │
│  │ duration                    ││  └──────────────────────────────┘        │
│  │ issue_date                  ││                                           │
│  │ pdf_url                     ││                                           │
│  │ created_at                  ││                                           │
│  └─────────────────────────────┼┘                                           │
│                                │                                            │
│  ┌────────────────────────────┼──────────────┐                             │
│  │    course_certificates     │              │                             │
│  ├────────────────────────────┼──────────────┤                             │
│  │ course_cert_id PK          │              │                             │
│  │ student_name               │              │                             │
│  │ course_id FK ──────────────┘              │                             │
│  │ course_name                               │                             │
│  │ duration                                  │                             │
│  │ trainer_name                              │                             │
│  │ template_id FK ───────────────────────────┘                             │
│  │ cert_unique_id                                                          │
│  │ issue_date                                                              │
│  │ pdf_url                                                                 │
│  │ created_at                                                              │
│  └─────────────────────────────────────────────────────────────────────────┘
│                                                                              │
│  Indexes:                                                                   │
│  - idx_intern_email (interns.email)                                        │
│  - idx_cert_unique_id (certificates.cert_unique_id)                        │
│  - idx_intern_id (certificates.intern_id)                                  │
│  - idx_course_cert_unique_id (course_certificates.cert_unique_id)          │
│  - idx_course_id (course_certificates.course_id)                           │
│  - idx_template_type (templates.template_type)                             │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────────┐
│                           FILE SYSTEM STORAGE                                │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                              │
│  server/uploads/                                                            │
│  ├── templates/                  (Certificate background images)           │
│  │   ├── 1234567890-template1.jpg                                          │
│  │   ├── 1234567891-template2.png                                          │
│  │   └── ...                                                                │
│  │                                                                           │
│  └── certificates/                (Generated PDF certificates)             │
│      ├── CERT-2026-ABC12345.pdf                                            │
│      ├── CERT-2026-XYZ67890.pdf                                            │
│      └── ...                                                                │
│                                                                              │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 🔄 Data Flow Diagrams

### 1. Certificate Generation Flow

```
┌─────────┐
│  ADMIN  │
└────┬────┘
     │ 1. Select Intern + Template
     ▼
┌─────────────────────┐
│  Generate Cert Page │
└─────────┬───────────┘
          │ 2. POST /api/certificate/create
          ▼
┌─────────────────────────┐
│  Certificate Controller │
└─────────┬───────────────┘
          │ 3. Fetch intern data
          ▼
┌─────────────────┐
│  MySQL Database │
└─────────┬───────┘
          │ 4. Return intern details
          ▼
┌─────────────────────────┐
│  Certificate Controller │
└─────────┬───────────────┘
          │ 5. Generate unique ID
          │ 6. Create QR code
          ▼
┌─────────────────┐
│  PDF Generator  │
└─────────┬───────┘
          │ 7. Create premium PDF
          │    - Borders
          │    - Decorations
          │    - QR code
          │    - Signatures
          ▼
┌─────────────────┐
│  File System    │
│  /uploads/      │
│  certificates/  │
└─────────┬───────┘
          │ 8. Save PDF
          ▼
┌─────────────────┐
│  MySQL Database │
└─────────┬───────┘
          │ 9. Store certificate record
          ▼
┌─────────────────────────┐
│  Certificate Controller │
└─────────┬───────────────┘
          │ 10. Return success
          ▼
┌─────────────────────┐
│  Frontend           │
│  Show success msg   │
└─────────────────────┘
```

---

### 2. Certificate Verification Flow

```
┌─────────┐
│  USER   │
└────┬────┘
     │ 1. Scan QR code or enter ID
     ▼
┌─────────────────────┐
│  Verify Page        │
└─────────┬───────────┘
          │ 2. GET /api/certificate/verify/:certId
          ▼
┌─────────────────────────┐
│  Certificate Controller │
└─────────┬───────────────┘
          │ 3. Search in certificates table
          ▼
┌─────────────────┐
│  MySQL Database │
└─────────┬───────┘
          │ 4. If found, return data
          │    If not found, search course_certificates
          ▼
┌─────────────────────────┐
│  Certificate Controller │
└─────────┬───────────────┘
          │ 5. Return certificate details
          │    or "not found" message
          ▼
┌─────────────────────┐
│  Verify Page        │
│  Display result     │
│  ✓ Valid            │
│  or                 │
│  ✗ Invalid          │
└─────────────────────┘
```

---

### 3. Authentication Flow

```
┌─────────┐
│  USER   │
└────┬────┘
     │ 1. Enter credentials
     ▼
┌─────────────────────┐
│  Login Page         │
└─────────┬───────────┘
          │ 2. POST /api/admin/login
          │    or /api/intern/login
          ▼
┌─────────────────────────┐
│  Auth Controller        │
└─────────┬───────────────┘
          │ 3. Query database
          ▼
┌─────────────────┐
│  MySQL Database │
└─────────┬───────┘
          │ 4. Return user data
          ▼
┌─────────────────────────┐
│  Auth Controller        │
└─────────┬───────────────┘
          │ 5. Verify password (bcrypt)
          │ 6. Generate JWT token
          ▼
┌─────────────────────┐
│  Login Page         │
└─────────┬───────────┘
          │ 7. Store token in localStorage
          │ 8. Redirect to dashboard
          ▼
┌─────────────────────┐
│  Dashboard          │
└─────────────────────┘

For subsequent requests:

┌─────────────────────┐
│  Frontend           │
└─────────┬───────────┘
          │ Include token in header
          │ Authorization: Bearer <token>
          ▼
┌─────────────────────────┐
│  Auth Middleware        │
└─────────┬───────────────┘
          │ Verify token
          │ Decode user info
          ▼
┌─────────────────────────┐
│  Controller             │
│  Process request        │
└─────────────────────────┘
```

---

## 🎯 User Role Hierarchy

```
┌─────────────────────────────────────────────────────────────┐
│                      SYSTEM USERS                            │
└─────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┼─────────────┐
                │             │             │
                ▼             ▼             ▼
        ┌───────────┐  ┌───────────┐  ┌───────────┐
        │   ADMIN   │  │   INTERN  │  │   PUBLIC  │
        └───────────┘  └───────────┘  └───────────┘
              │              │              │
              │              │              │
    ┌─────────┴─────────┐    │              │
    │                   │    │              │
    ▼                   ▼    ▼              ▼
┌─────────┐      ┌─────────────┐    ┌──────────────┐
│ Manage  │      │  Manage     │    │ View Own     │
│ Interns │      │  Courses    │    │ Certificate  │
└─────────┘      └─────────────┘    └──────────────┘
    │                   │                    │
    ▼                   ▼                    ▼
┌─────────┐      ┌─────────────┐    ┌──────────────┐
│ Manage  │      │  Upload     │    │ Download     │
│Templates│      │  Templates  │    │ PDF          │
└─────────┘      └─────────────┘    └──────────────┘
    │                   │
    ▼                   ▼
┌─────────┐      ┌─────────────┐    ┌──────────────┐
│Generate │      │  View All   │    │ Verify       │
│  Certs  │      │  Certs      │    │ Certificate  │
└─────────┘      └─────────────┘    └──────────────┘
    │                   │                    │
    ▼                   ▼                    ▼
┌─────────┐      ┌─────────────┐    ┌──────────────┐
│  View   │      │  Dashboard  │    │ Search       │
│  Stats  │      │  Stats      │    │ Certificates │
└─────────┘      └─────────────┘    └──────────────┘
```

---

## 🔐 Security Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                           │
└─────────────────────────────────────────────────────────────┘

Layer 1: Frontend Protection
┌─────────────────────────────────────────────────────────────┐
│  - Route Guards (React Router)                              │
│  - Token Validation                                         │
│  - Conditional Rendering                                    │
│  - Form Validation                                          │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
Layer 2: Network Security
┌─────────────────────────────────────────────────────────────┐
│  - HTTPS (Production)                                       │
│  - CORS Configuration                                       │
│  - JWT Token in Headers                                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
Layer 3: API Middleware
┌─────────────────────────────────────────────────────────────┐
│  - verifyToken() Middleware                                 │
│  - Token Expiration Check                                   │
│  - User Authentication                                      │
│  - Request Validation                                       │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
Layer 4: Business Logic
┌─────────────────────────────────────────────────────────────┐
│  - Input Sanitization                                       │
│  - Authorization Checks                                     │
│  - Data Validation                                          │
│  - Error Handling                                           │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
Layer 5: Database Security
┌─────────────────────────────────────────────────────────────┐
│  - Parameterized Queries                                    │
│  - SQL Injection Prevention                                 │
│  - Foreign Key Constraints                                  │
│  - Data Integrity Rules                                     │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
Layer 6: Data Storage
┌─────────────────────────────────────────────────────────────┐
│  - Password Hashing (bcrypt)                                │
│  - Secure File Storage                                      │
│  - Environment Variables                                    │
│  - No Sensitive Data in Code                                │
└─────────────────────────────────────────────────────────────┘
```

---

## 📦 Module Dependencies

```
Backend Dependencies:
┌─────────────────────────────────────────────────────────────┐
│  express          → Web framework                           │
│  mysql2           → Database driver                         │
│  bcrypt           → Password hashing                        │
│  jsonwebtoken     → JWT authentication                      │
│  dotenv           → Environment variables                   │
│  cors             → Cross-origin requests                   │
│  multer           → File uploads                            │
│  pdfkit           → PDF generation                          │
│  qrcode           → QR code generation                      │
└─────────────────────────────────────────────────────────────┘

Frontend Dependencies:
┌─────────────────────────────────────────────────────────────┐
│  react            → UI framework                            │
│  react-dom        → React rendering                         │
│  react-router-dom → Routing                                 │
│  axios            → HTTP client                             │
│  qrcode           → QR code generation                      │
│  tailwindcss      → Styling                                 │
│  vite             → Build tool                              │
└─────────────────────────────────────────────────────────────┘
```

---

## 🎨 Component Hierarchy

```
App
├── DemoModeToggle (Global)
├── Router
    ├── Public Routes
    │   ├── VerifyCertificate
    │   ├── StudentCertificates
    │   ├── AdminLogin
    │   └── InternLogin
    │
    ├── Admin Routes (Protected)
    │   ├── AdminLayout
    │   │   ├── Sidebar Navigation
    │   │   └── Content Area
    │   ├── AdminDashboard
    │   ├── AddIntern
    │   ├── AllInterns
    │   ├── ManageInterns
    │   ├── AddCourse
    │   ├── ManageCourses
    │   ├── UploadTemplate
    │   ├── AllTemplates
    │   ├── GenerateCertificate
    │   ├── CertificatesList
    │   └── AllCourseCertificates
    │
    └── Intern Routes (Protected)
        ├── InternLayout
        │   ├── Header
        │   └── Content Area
        ├── InternDashboard
        └── MyCertificate
            ├── Certificate Details Card
            ├── QR Code Preview
            └── Action Buttons
```

---

## 🎯 Summary

This system architecture provides:

✅ **Scalable Structure**: Modular design for easy expansion  
✅ **Security**: Multi-layer protection  
✅ **Performance**: Optimized database queries  
✅ **Maintainability**: Clear separation of concerns  
✅ **Flexibility**: Support for multiple certificate types  
✅ **Reliability**: Error handling at every layer  

**Perfect for production deployment!** 🚀
