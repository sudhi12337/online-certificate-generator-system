import { useState } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function UploadTemplate() {
  const [templateName, setTemplateName] = useState('')
  const [templateType, setTemplateType] = useState('internship')
  const [file, setFile] = useState(null)
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    formData.append('template_name', templateName)
    formData.append('template_type', templateType)
    formData.append('template', file)

    try {
      await API.post('/template/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      })
      setMessage('Template uploaded successfully!')
      setTemplateName('')
      setTemplateType('internship')
      setFile(null)
      setTimeout(() => setMessage(''), 3000)
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to upload template')
    }
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Upload Certificate Template</h1>
      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl">
        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Template Name</label>
            <input
              type="text"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={templateName}
              onChange={(e) => setTemplateName(e.target.value)}
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Template Type</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={templateType}
              onChange={(e) => setTemplateType(e.target.value)}
            >
              <option value="internship">Internship Certificate</option>
              <option value="course">Course Certificate</option>
            </select>
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Upload Template Image (PNG/JPG)</label>
            <input
              type="file"
              accept="image/*"
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onChange={(e) => setFile(e.target.files[0])}
              required
            />
            <p className="text-sm text-gray-500 mt-2">Upload a certificate template image. Text will be overlaid on this.</p>
          </div>
          <button type="submit" className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
            Upload Template
          </button>
        </form>
      </div>
    </AdminLayout>
  )
}

export default UploadTemplate
