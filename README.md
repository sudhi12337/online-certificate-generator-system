# 🎓 Premium Certificate Generator System

A full-stack web application for generating, managing, and verifying professional digital certificates for internships and courses with premium award-style design.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18+-blue.svg)](https://reactjs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-8+-orange.svg)](https://www.mysql.com/)

## ✨ Features

### 🎨 Premium Certificate Design
- **Award-Style Layout**: Triple-layered elegant borders with gold and navy accents
- **Decorative Elements**: Ornamental corners, gold dividers, and professional typography
- **High-Quality Output**: Print-ready PDF certificates with 842x595px resolution
- **QR Code Integration**: Embedded verification QR codes with decorative frames
- **Signature Sections**: Three signature lines for trainer, HOD, and director
- **Professional Fonts**: Helvetica family with character spacing and hierarchy

### 🔐 Dual Certificate System
- **Internship Certificates**: Navy blue and gold color scheme
- **Course Certificates**: Bronze and brown color scheme
- Separate management workflows for each type
- Custom templates support for both types

### 👥 User Management
- **Admin Panel**: Complete control over system
- **Intern Portal**: View and download certificates
- **Public Access**: Certificate verification without login
- Role-based access control with JWT authentication

### 📊 Core Functionalities
- ✅ Full CRUD operations for interns
- ✅ Full CRUD operations for courses
- ✅ Template upload and management
- ✅ Certificate generation with unique IDs
- ✅ QR code verification system
- ✅ Dashboard with statistics
- ✅ Demo mode for testing

### 🔍 Certificate Verification
- QR code scanning support
- Manual certificate ID entry
- Public verification page
- Displays complete certificate details
- Works for both internship and course certificates

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MySQL 8+
- npm or yarn

### Installation

#### Option 1: Automated Installation (Recommended)

**Windows:**
```bash
install.bat
```

**Linux/Mac:**
```bash
chmod +x install.sh
./install.sh
```

#### Option 2: Manual Installation

1. **Clone the repository**
```bash
git clone https://github.com/sudhi12337/online-certificate-generator-system.git
cd online-certificate-generator-system
```

2. **Setup Database**
```bash
# Login to MySQL
mysql -u root -p

# Run schema
mysql -u root -p < database/schema.sql

# (Optional) Add sample data
mysql -u root -p < database/seed.sql
```

3. **Create Admin User**
```bash
cd database
node create-admin.js
# Follow prompts to create admin account
```

4. **Configure Backend**
```bash
cd server
npm install

# Create .env file
cp .env.example .env
# Edit .env with your database credentials
```

5. **Configure Frontend**
```bash
cd client
npm install
```

6. **Start Development Servers**

Terminal 1 (Backend):
```bash
cd server
npm start
```

Terminal 2 (Frontend):
```bash
cd client
npm run dev
```

7. **Access Application**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Admin Login: http://localhost:5173/admin/login
- Intern Login: http://localhost:5173/intern/login
- Verification: http://localhost:5173/verify

## 📁 Project Structure

```
online-certificate-generator-system/
├── client/                      # React frontend
│   ├── src/
│   │   ├── components/          # Reusable components
│   │   ├── pages/               # Page components
│   │   ├── utils/               # Utility functions
│   │   └── App.jsx              # Main app component
│   └── package.json
│
├── server/                      # Node.js backend
│   ├── controllers/             # Business logic
│   ├── routes/                  # API routes
│   ├── middleware/              # Custom middleware
│   ├── utils/                   # Utility functions
│   ├── uploads/                 # File storage
│   └── server.js                # Main server file
│
├── database/                    # Database scripts
│   ├── schema.sql               # Database schema
│   ├── seed.sql                 # Sample data
│   └── create-admin.js          # Admin creation
│
└── Documentation/               # Project documentation
```

## 🎯 Usage

### Admin Workflow

1. **Login** to admin panel
2. **Add Interns** or **Add Courses**
3. **Upload Templates** (optional - system has default design)
4. **Generate Certificates** by selecting intern/student and template
5. **View All Certificates** and download PDFs
6. **Manage** interns and courses (edit/delete)

### Intern Workflow

1. **Login** with email and password
2. **View Dashboard** with personal information
3. **View Certificate** with QR code preview
4. **Download PDF** certificate

### Public Verification

1. Visit **Verification Page**
2. **Scan QR Code** or **Enter Certificate ID**
3. View certificate details and authenticity status

## 🎨 Certificate Design Features

### Visual Elements
- Triple-layered borders (Gold/Navy/Gold)
- Decorative corner ornaments
- Premium cream background with subtle pattern
- Professional Helvetica fonts with character spacing
- Gold accent lines and dividers
- Highlighted domain/course box
- Information box with certificate ID and date
- Three signature sections
- Large QR code (120x120px) with gold frame
- Professional footer

### Color Schemes

**Internship Certificates:**
- Primary: Navy Blue (#1e3a8a)
- Accent: Gold (#D4AF37)
- Background: Cream (#FEFDFB)

**Course Certificates:**
- Primary: Saddle Brown (#8b4513)
- Accent: Bronze (#CD7F32)
- Background: Ivory (#FFFEF7)

## 🔧 API Endpoints

### Admin Routes
- `POST /api/admin/login` - Admin login
- `GET /api/admin/stats` - Dashboard statistics

### Intern Routes
- `POST /api/intern/login` - Intern login
- `POST /api/intern/add` - Add new intern
- `GET /api/intern/all` - Get all interns
- `GET /api/intern/:id` - Get intern by ID
- `PUT /api/intern/:id` - Update intern
- `DELETE /api/intern/:id` - Delete intern

### Certificate Routes
- `POST /api/certificate/create` - Generate certificate
- `GET /api/certificate/all` - Get all certificates
- `GET /api/certificate/intern/:id` - Get intern's certificate
- `GET /api/certificate/verify/:certId` - Verify certificate

### Course Routes
- `POST /api/course/add` - Add new course
- `GET /api/course/all` - Get all courses
- `GET /api/course/:id` - Get course by ID
- `PUT /api/course/:id` - Update course
- `DELETE /api/course/:id` - Delete course

### Template Routes
- `POST /api/template/upload` - Upload template
- `GET /api/template/all` - Get all templates

## 🗄️ Database Schema

### Tables
1. **admins** - Admin user credentials
2. **interns** - Intern information and credentials
3. **templates** - Certificate template images
4. **certificates** - Generated internship certificates
5. **courses** - Course information
6. **course_certificates** - Generated course certificates

See [DATABASE_SCHEMA.md](database/DATABASE_SCHEMA.md) for detailed schema.

## 🔐 Security Features

- JWT authentication for protected routes
- Bcrypt password hashing
- Token verification middleware
- SQL injection prevention (parameterized queries)
- CORS configuration
- Secure file uploads
- Environment variable protection

## 🛠️ Tech Stack

### Frontend
- React 18
- React Router v6
- Axios
- Tailwind CSS
- Vite
- QRCode.js

### Backend
- Node.js
- Express.js
- MySQL2
- JWT (jsonwebtoken)
- Bcrypt
- Multer
- PDFKit
- QRCode

## 📚 Documentation

- [Complete Functionality Guide](PROJECT_FUNCTIONALITY_AND_MODELS.md)
- [System Architecture](SYSTEM_ARCHITECTURE_DIAGRAM.md)
- [Premium Design Guide](PREMIUM_CERTIFICATE_DESIGN.md)
- [Quick Reference](QUICK_REFERENCE.md)
- [Visual Preview](WHAT_YOU_WILL_SEE.md)

## 🎯 Key Features Highlight

### Premium PDF Generation
- Professional award-style certificates
- High-resolution output (A4 landscape)
- Embedded QR codes for verification
- Custom template support
- Automatic unique ID generation

### QR Code Verification
- Embedded in PDF certificates
- Scannable with any QR reader
- Links to public verification page
- Displays full certificate details
- No login required for verification

### Demo Mode
- Test all features without database
- Mock data for demonstrations
- Toggle on/off easily
- Perfect for presentations

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Sudhi**
- GitHub: [@sudhi12337](https://github.com/sudhi12337)

## 🙏 Acknowledgments

- Premium certificate design inspired by professional award certificates
- QR code verification system for authenticity
- Built with modern web technologies

## 📞 Support

For support, email your-email@example.com or open an issue in the repository.

## 🚀 Deployment

### Production Deployment

1. **Build Frontend**
```bash
cd client
npm run build
```

2. **Configure Environment**
- Set production database credentials
- Update `CLIENT_URL` in server `.env`
- Configure CORS for production domain

3. **Deploy Backend**
- Deploy to your preferred hosting (Heroku, AWS, DigitalOcean)
- Ensure MySQL database is accessible
- Set environment variables

4. **Deploy Frontend**
- Deploy build folder to static hosting (Netlify, Vercel, AWS S3)
- Update API base URL in `client/src/utils/api.js`

## 📊 Screenshots

### Admin Dashboard
![Admin Dashboard](screenshots/admin-dashboard.png)

### Premium Certificate
![Certificate Sample](screenshots/certificate-sample.png)

### Verification Page
![Verification](screenshots/verification.png)

---

⭐ **Star this repository if you find it helpful!**

Made with ❤️ by Sudhi
