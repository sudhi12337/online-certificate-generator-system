import { useState, useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function ManageCourses() {
  const [courses, setCourses] = useState([])
  const [editingCourse, setEditingCourse] = useState(null)
  const [formData, setFormData] = useState({
    course_name: '',
    duration: '',
    trainer_name: '',
    description: ''
  })
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const { data } = await API.get('/course/all')
      setCourses(data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleEdit = (course) => {
    setEditingCourse(course.course_id)
    setFormData({
      course_name: course.course_name,
      duration: course.duration,
      trainer_name: course.trainer_name,
      description: course.description || ''
    })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    try {
      await API.put(`/course/${editingCourse}`, formData)
      setMessage('Course updated successfully!')
      setEditingCourse(null)
      fetchCourses()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to update course')
    }
  }

  const handleDelete = async (courseId) => {
    if (!window.confirm('Are you sure you want to delete this course?')) return
    
    try {
      await API.delete(`/course/${courseId}`)
      setMessage('Course deleted successfully!')
      fetchCourses()
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to delete course')
    }
  }

  const handleCancel = () => {
    setEditingCourse(null)
    setFormData({ course_name: '', duration: '', trainer_name: '', description: '' })
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Manage Courses</h1>
      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}

      {editingCourse && (
        <div className="bg-white p-6 rounded-lg shadow-md mb-6">
          <h2 className="text-xl font-bold mb-4">Edit Course</h2>
          <form onSubmit={handleUpdate}>
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-gray-700 mb-2">Course Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={formData.course_name}
                  onChange={(e) => setFormData({ ...formData, course_name: e.target.value })}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2">Duration</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={formData.duration}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  required
                />
              </div>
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
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Description</label>
              <textarea
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                rows="3"
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
            </div>
            <div className="flex gap-2">
              <button type="submit" className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700">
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
          <thead className="bg-orange-600 text-white">
            <tr>
              <th className="px-6 py-3 text-left">Course Name</th>
              <th className="px-6 py-3 text-left">Duration</th>
              <th className="px-6 py-3 text-left">Trainer</th>
              <th className="px-6 py-3 text-left">Description</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course.course_id} className="border-b hover:bg-gray-50">
                <td className="px-6 py-4">{course.course_name}</td>
                <td className="px-6 py-4">{course.duration}</td>
                <td className="px-6 py-4">{course.trainer_name}</td>
                <td className="px-6 py-4">{course.description || 'N/A'}</td>
                <td className="px-6 py-4 text-center">
                  <button
                    onClick={() => handleEdit(course)}
                    className="bg-blue-500 text-white px-3 py-1 rounded mr-2 hover:bg-blue-600"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(course.course_id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {courses.length === 0 && (
          <div className="text-center py-8 text-gray-500">No courses found</div>
        )}
      </div>
    </AdminLayout>
  )
}

export default ManageCourses
