import { useState, useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function AllCourseCertificates() {
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    try {
      const { data } = await API.get('/course-certificate/all')
      setCertificates(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const downloadCertificate = (pdfUrl) => {
    window.open(`http://localhost:5000${pdfUrl}`, '_blank')
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">All Course Certificates</h1>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        {loading ? (
          <div className="text-center py-8 text-gray-500">Loading...</div>
        ) : (
          <table className="w-full">
            <thead className="bg-teal-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left">Certificate ID</th>
                <th className="px-6 py-3 text-left">Student Name</th>
                <th className="px-6 py-3 text-left">Course Name</th>
                <th className="px-6 py-3 text-left">Issue Date</th>
                <th className="px-6 py-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {certificates.map((cert) => (
                <tr key={cert.course_cert_id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 font-mono text-sm">{cert.cert_unique_id}</td>
                  <td className="px-6 py-4">{cert.student_name}</td>
                  <td className="px-6 py-4">{cert.course_name}</td>
                  <td className="px-6 py-4">{new Date(cert.issue_date).toLocaleDateString()}</td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => downloadCertificate(cert.pdf_url)}
                      className="bg-teal-600 text-white px-4 py-1 rounded hover:bg-teal-700"
                    >
                      Download
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        {!loading && certificates.length === 0 && (
          <div className="text-center py-8 text-gray-500">No course certificates found</div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AllCourseCertificates
