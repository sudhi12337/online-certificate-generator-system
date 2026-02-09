import { useState, useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function ManageInterns() {
  const [interns, setInterns] = useState([])
  const [editingIntern, setEditingIntern] = useState(null)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    domain: '',
    duration: '',
    supervisor_name: ''
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchInterns()
  }, [])

  const fetchInterns = async () => {
    try {
      const { data } = await API.get('/intern/all')
      setInterns(data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleEdit = (intern) => {
    setEditingIntern(intern.intern_id)
    setFormData({
      name: intern.name,
      email: intern.email,
      phone: intern.phone || '',
      domain: intern.domain,
      duration: intern.duration,
      supervisor_name: intern.supervisor_name || ''
    })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await API.put(`/intern/${editingIntern}`, formData)
      setMessage('Intern updated successfully!')
      setEditingIntern(null)
      fetchInterns()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update intern')
    }
  }

  const handleDelete = async (internId) => {
    if (!window.confirm('Are you sure you want to delete this intern? Their certificate history will remain unchanged.')) return
    
    try {
      await API.delete(`/intern/${internId}`)
      setMessage('Intern deleted successfully!')
      fetchInterns()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete intern')
    }
  }

  const handleCancel = () => {
    setEditingIntern(null)
    setFormData({ name: '', email: '', phone: '', domain: '', duration: '', supervisor_name: '' })
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Manage Interns</h1>
      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {editingIntern && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-bold mb-4">Edit Intern</h2>
          <form onSubmit={handleUpdate}>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Internship Domain</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.domain}
                  onChange={(e) => setFormData({ ...formData, domain: e.target.value })}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 mb-2">Duration</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Supervisor Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  value={formData.supervisor_name}
                  onChange={(e) => setFormData({ ...formData, supervisor_name: e.target.value })}
                />
              </div>
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
                Update
              </button>
              <button type="button" onClick={handleCancel} className="bg-gray-500 text-white px-6 py-2 rounded-lg hover:bg-gray-600">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Name</th>
              <th className="px-6 py-3 text-left">Email</th>
              <th className="px-6 py-3 text-left">Phone</th>
              <th className="px-6 py-3 text-left">Domain</th>
              <th className="px-6 py-3 text-left">Duration</th>
              <th className="px-6 py-3 text-left">Supervisor</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {interns.map((intern) => (
              <tr key={intern.intern_id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">{intern.name}</td>
                <td className="px-6 py-4">{intern.email}</td>
                <td className="px-6 py-4">{intern.phone || 'N/A'}</td>
                <td className="px-6 py-4">{intern.domain}</td>
                <td className="px-6 py-4">{intern.duration}</td>
                <td className="px-6 py-4">{intern.supervisor_name || 'N/A'}</td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleEdit(intern)}
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(intern.intern_id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {interns.length === 0 && (
          <div className="text-center py-8 text-gray-500">No interns found</div>
        )}
      </div>
    </AdminLayout>
  )
}

export default ManageInterns
