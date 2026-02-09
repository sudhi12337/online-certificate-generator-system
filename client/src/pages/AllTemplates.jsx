import { useState, useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function AllTemplates() {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTemplates()
  }, [])

  const fetchTemplates = async () => {
    try {
      const { data } = await API.get('/template/all')
      setTemplates(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const viewTemplate = (imageUrl) => {
    // Check if we're in demo mode and show a message
    if (localStorage.getItem('demoMode') === 'true') {
      alert('Demo Mode: Template preview is not available in demo mode. Please upload actual templates to view them.')
      return
    }
    window.open(`http://localhost:5000${imageUrl}`, '_blank')
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">All Templates</h1>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : (
          <table className="w-full">
            <thead className="bg-purple-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Template Name</th>
                <th className="px-6 py-3 text-left">Type</th>
                <th className="px-6 py-3 text-left">Created At</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {templates.map((template) => (
                <tr key={template.template_id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{template.template_id}</td>
                  <td className="px-6 py-4">{template.template_name}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs ${
                      template.template_type === 'internship' 
                        ? 'bg-blue-100 text-blue-800' 
                        : 'bg-orange-100 text-orange-800'
                    }`}>
                      {template.template_type}
                    </span>
                  </td>
                  <td className="px-6 py-4">{new Date(template.created_at).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => viewTemplate(template.image_url)}
                      className="bg-purple-600 text-white px-4 py-1 rounded hover:bg-purple-700 mr-2"
                    >
                      View
                    </button>
                    {localStorage.getItem('demoMode') === 'true' && (
                      <span className="text-xs text-gray-500">(Demo)</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && templates.length === 0 && (
          <div className="text-center py-8 text-gray-500">No templates found</div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AllTemplates
