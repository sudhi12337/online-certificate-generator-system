# 🎓 Internship Certificate Generation System

A complete full-stack application for managing and generating internship certificates with admin and intern portals.

## 🚀 Tech Stack

- **Frontend**: React.js + Vite + TailwindCSS
- **Backend**: Node.js + Express.js
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **PDF Generation**: PDFKit

## ✨ Features

### Admin Panel
- ✅ Secure login with JWT authentication
- ✅ Add and manage interns
- ✅ Upload certificate templates
- ✅ Generate certificates with unique IDs
- ✅ View all certificates
- ✅ Dashboard with statistics

### Intern Panel
- ✅ Secure login
- ✅ View profile information
- ✅ Download certificate (PDF)
- ✅ View certificate details

### Public Features
- ✅ Certificate verification by ID
- ✅ Public verification page

## 📁 Project Structure

```
internship-certificate-system/
├── client/                 # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── utils/         # API utilities
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/                # Node.js Backend
│   ├── controllers/       # Business logic
│   ├── routes/           # API routes
│   ├── middleware/       # Auth middleware
│   ├── db/              # Database connection
│   ├── utils/           # PDF generator
│   ├── uploads/         # File storage
│   ├── server.js
│   └── package.json
└── database/            # MySQL schema
    ├── schema.sql
    └── seed.sql
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MySQL (v8 or higher)
- npm or yarn

### Step 1: Clone & Install

```bash
# Install backend dependencies
cd server
npm install

# Install frontend dependencies
cd ../client
npm install
```

### Step 2: Database Setup

```bash
# Login to MySQL
mysql -u root -p

# Run schema
source database/schema.sql

# (Optional) Run seed data
source database/seed.sql
```

### Step 3: Configure Environment

Edit `server/.env`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=internship_certificate_db
JWT_SECRET=your_secret_key_here
```

### Step 4: Run the Application

```bash
# Terminal 1 - Start backend
cd server
npm run dev

# Terminal 2 - Start frontend
cd client
npm run dev
```

## 🌐 Access URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Admin Login**: http://localhost:3000/admin/login
- **Intern Login**: http://localhost:3000/intern/login
- **Verify Certificate**: http://localhost:3000/verify

## 🔑 Default Credentials

### Admin
- Username: `admin`
- Password: `admin123`

### Intern (Sample)
- Email: `john@example.com`
- Password: `intern123`

## 📚 API Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

## 🎯 Usage Flow

1. **Admin logs in** → Adds interns → Uploads templates
2. **Admin generates certificate** → Selects intern & template
3. **System creates PDF** → Assigns unique certificate ID
4. **Intern logs in** → Views & downloads certificate
5. **Anyone can verify** → Enter certificate ID on public page

## 🔒 Security Features

- Password hashing with bcrypt
- JWT-based authentication
- Protected API routes
- Input validation
- SQL injection prevention

## 📝 License

MIT License - Feel free to use for your projects!

## 👨‍💻 Author

Built with ❤️ for internship management
