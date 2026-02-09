import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import AdminLogin from './pages/AdminLogin'
import AdminDashboard from './pages/AdminDashboard'
import AddIntern from './pages/AddIntern'
import AddCourse from './pages/AddCourse'
import ManageCourses from './pages/ManageCourses'
import ManageInterns from './pages/ManageInterns'
import UploadTemplate from './pages/UploadTemplate'
import GenerateCertificate from './pages/GenerateCertificate'
import CertificatesList from './pages/CertificatesList'
import AllInterns from './pages/AllInterns'
import AllTemplates from './pages/AllTemplates'
import AllCourseCertificates from './pages/AllCourseCertificates'
import InternLogin from './pages/InternLogin'
import InternDashboard from './pages/InternDashboard'
import MyCertificate from './pages/MyCertificate'
import StudentCertificates from './pages/StudentCertificates'
import VerifyCertificate from './pages/VerifyCertificate'
import DemoModeToggle from './components/DemoModeToggle'

function App() {
  return (
    <Router>
      <DemoModeToggle />
      <Routes>
        <Route path="/" element={<Navigate to="/verify" />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/add-intern" element={<AddIntern />} />
        <Route path="/admin/all-interns" element={<AllInterns />} />
        <Route path="/admin/manage-interns" element={<ManageInterns />} />
        <Route path="/admin/add-course" element={<AddCourse />} />
        <Route path="/admin/manage-courses" element={<ManageCourses />} />
        <Route path="/admin/upload-template" element={<UploadTemplate />} />
        <Route path="/admin/all-templates" element={<AllTemplates />} />
        <Route path="/admin/generate-certificate" element={<GenerateCertificate />} />
        <Route path="/admin/certificates" element={<CertificatesList />} />
        <Route path="/admin/all-course-certificates" element={<AllCourseCertificates />} />
        <Route path="/intern/login" element={<InternLogin />} />
        <Route path="/intern/dashboard" element={<InternDashboard />} />
        <Route path="/intern/certificate" element={<MyCertificate />} />
        <Route path="/student/certificates" element={<StudentCertificates />} />
        <Route path="/verify" element={<VerifyCertificate />} />
        <Route path="/verify/:certId" element={<VerifyCertificate />} />
      </Routes>
    </Router>
  )
}

export default App
