import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import API from '../utils/api'

function InternLogin() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const { data } = await API.post('/intern/login', formData)
      localStorage.setItem('token', data.token)
      localStorage.setItem('userType', 'intern')
      localStorage.setItem('internId', data.internId)
      navigate('/intern/dashboard')
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-600">
      <div className="bg-white p-8 rounded-lg shadow-2xl w-96">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-800">Intern Login</h2>
        {error && <div className="bg-red-100 text-red-700 p-3 rounded mb-4">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Email</label>
            <input
              type="email"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Password</label>
            <input
              type="password"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>
          <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">
            Login
          </button>
        </form>
        
        {/* Demo Credentials Hint */}
        <div className="mt-4 bg-blue-50 border border-blue-200 p-3 rounded-lg">
          <p className="text-xs text-blue-800 font-semibold mb-1">🔑 Demo Credentials:</p>
          <div className="text-xs text-blue-700 space-y-0.5">
            <p>Email: <code className="bg-white px-1.5 py-0.5 rounded">john@example.com</code></p>
            <p>Password: <code className="bg-white px-1.5 py-0.5 rounded">intern123</code></p>
            <p className="text-[10px] mt-1 text-blue-600">
              Also try: jane@example.com, mike@example.com
            </p>
          </div>
        </div>

        <div className="mt-4 text-center">
          <Link to="/admin/login" className="text-blue-600 hover:underline">Admin Login</Link>
          <span className="mx-2">|</span>
          <Link to="/verify" className="text-blue-600 hover:underline">Verify Certificate</Link>
        </div>
      </div>
    </div>
  )
}

export default InternLogin
