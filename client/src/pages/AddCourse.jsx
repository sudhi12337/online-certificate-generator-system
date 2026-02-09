import { useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function AddCourse() {
  const [formData, setFormData] = useState({
    course_name: '',
    duration: '',
    trainer_name: '',
    description: ''
  })
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await API.post('/course/add', formData)
      setMessage('Course added successfully!')
      setFormData({ course_name: '', duration: '', trainer_name: '', description: '' })
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to add course')
    }
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Add New Course</h1>
      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Course Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={formData.course_name}
              onChange={(e) => setFormData({ ...formData, course_name: e.target.value })}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Duration</label>
            <input
              type="text"
              placeholder="e.g., 4 weeks, 2 months"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={formData.duration}
              onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Trainer Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              value={formData.trainer_name}
              onChange={(e) => setFormData({ ...formData, trainer_name: e.target.value })}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Description (Optional)</label>
            <textarea
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              rows="4"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>
          <button type="submit" className="w-full bg-orange-600 text-white py-2 rounded-lg hover:bg-orange-700 transition">
            Add Course
          </button>
        </form>
      </div>
    </AdminLayout>
  )
}

export default AddCourse
