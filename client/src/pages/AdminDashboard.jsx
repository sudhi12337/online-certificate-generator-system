import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function AdminDashboard() {
  const navigate = useNavigate()
  const [stats, setStats] = useState({ 
    interns: 0, 
    certificates: 0, 
    templates: 0,
    courses: 0,
    courseCertificates: 0
  })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const { data } = await API.get('/admin/stats')
      setStats(data)
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div 
          onClick={() => navigate('/admin/all-interns')}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
        >
          <h3 className="text-gray-500 text-sm uppercase">Total Interns</h3>
          <p className="text-4xl font-bold text-indigo-600 mt-2">{stats.interns}</p>
          <p className="text-xs text-gray-400 mt-2">Click to view all</p>
        </div>
        <div 
          onClick={() => navigate('/admin/certificates')}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
        >
          <h3 className="text-gray-500 text-sm uppercase">Internship Certificates</h3>
          <p className="text-4xl font-bold text-green-600 mt-2">{stats.certificates}</p>
          <p className="text-xs text-gray-400 mt-2">Click to view all</p>
        </div>
        <div 
          onClick={() => navigate('/admin/all-templates')}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
        >
          <h3 className="text-gray-500 text-sm uppercase">Templates</h3>
          <p className="text-4xl font-bold text-purple-600 mt-2">{stats.templates}</p>
          <p className="text-xs text-gray-400 mt-2">Click to view all</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div 
          onClick={() => navigate('/admin/manage-courses')}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
        >
          <h3 className="text-gray-500 text-sm uppercase">Total Courses</h3>
          <p className="text-4xl font-bold text-orange-600 mt-2">{stats.courses}</p>
          <p className="text-xs text-gray-400 mt-2">Click to view all</p>
        </div>
        <div 
          onClick={() => navigate('/admin/all-course-certificates')}
          className="bg-white p-6 rounded-lg shadow-md cursor-pointer hover:shadow-lg transition-shadow"
        >
          <h3 className="text-gray-500 text-sm uppercase">Course Certificates</h3>
          <p className="text-4xl font-bold text-teal-600 mt-2">{stats.courseCertificates}</p>
          <p className="text-xs text-gray-400 mt-2">Click to view all</p>
        </div>
      </div>
    </AdminLayout>
  )
}

export default AdminDashboard
