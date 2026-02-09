import { Link, useNavigate } from 'react-router-dom'

function InternLayout({ children }) {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userType')
    localStorage.removeItem('internId')
    navigate('/intern/login')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-blue-600 text-white shadow-lg">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Intern Portal</h1>
          <div className="flex gap-4">
            <Link to="/intern/dashboard" className="hover:text-blue-200">Dashboard</Link>
            <Link to="/intern/certificate" className="hover:text-blue-200">My Certificate</Link>
            <button onClick={handleLogout} className="hover:text-blue-200">Logout</button>
          </div>
        </div>
      </nav>
      <main className="container mx-auto px-6 py-8">
        {children}
      </main>
    </div>
  )
}

export default InternLayout
