import { useState, useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function AllInterns() {
  const [interns, setInterns] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchInterns()
  }, [])

  const fetchInterns = async () => {
    try {
      const { data } = await API.get('/intern/all')
      setInterns(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">All Interns</h1>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : (
          <table className="w-full">
            <thead className="bg-indigo-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">ID</th>
                <th className="px-6 py-3 text-left">Name</th>
                <th className="px-6 py-3 text-left">Email</th>
                <th className="px-6 py-3 text-left">Phone</th>
                <th className="px-6 py-3 text-left">Domain</th>
                <th className="px-6 py-3 text-left">Duration</th>
                <th className="px-6 py-3 text-left">Supervisor</th>
                <th className="px-6 py-3 text-left">Created At</th>
              </tr>
            </thead>
            <tbody>
              {interns.map((intern) => (
                <tr key={intern.intern_id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4">{intern.intern_id}</td>
                  <td className="px-6 py-4">{intern.name}</td>
                  <td className="px-6 py-4">{intern.email}</td>
                  <td className="px-6 py-4">{intern.phone || 'N/A'}</td>
                  <td className="px-6 py-4">{intern.domain}</td>
                  <td className="px-6 py-4">{intern.duration}</td>
                  <td className="px-6 py-4">{intern.supervisor_name || 'N/A'}</td>
                  <td className="px-6 py-4">{new Date(intern.created_at).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && interns.length === 0 && (
          <div className="text-center py-8 text-gray-500">No interns found</div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AllInterns
