import { Link, useNavigate } from 'react-router-dom'

function AdminLayout({ children }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userType')
    navigate('/admin/login')
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <aside className="w-64 bg-indigo-800 text-white">
        <div className="p-6">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
        </div>
        <nav className="mt-6">
          <Link to="/admin/dashboard" className="block py-3 px-6 hover:bg-indigo-700">
            Dashboard
          </Link>
          
          <div className="mt-4 mb-2 px-6 text-xs uppercase text-indigo-300 font-semibold">Internships</div>
          <Link to="/admin/add-intern" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Add Intern
          </Link>
          <Link to="/admin/all-interns" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            All Interns
          </Link>
          <Link to="/admin/manage-interns" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Manage Interns
          </Link>
          
          <div className="mt-4 mb-2 px-6 text-xs uppercase text-orange-300 font-semibold">Courses</div>
          <Link to="/admin/add-course" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Add Course
          </Link>
          <Link to="/admin/manage-courses" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Manage Courses
          </Link>
          
          <div className="mt-4 mb-2 px-6 text-xs uppercase text-indigo-300 font-semibold">Certificates</div>
          <Link to="/admin/upload-template" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Upload Template
          </Link>
          <Link to="/admin/all-templates" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            All Templates
          </Link>
          <Link to="/admin/generate-certificate" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Generate Certificate
          </Link>
          <Link to="/admin/certificates" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Internship Certificates
          </Link>
          <Link to="/admin/all-course-certificates" className="block py-2 px-6 pl-8 hover:bg-indigo-700 text-sm">
            Course Certificates
          </Link>
          
          <button onClick={handleLogout} className="block w-full text-left py-3 px-6 hover:bg-indigo-700 mt-6">
            Logout
          </button>
        </nav>
      </aside>
      <main className="flex-1 overflow-y-auto p-8">
        {children}
      </main>
    </div>
  )
}

export default AdminLayout
