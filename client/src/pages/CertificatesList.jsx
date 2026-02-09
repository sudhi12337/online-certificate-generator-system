import { useState, useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function CertificatesList() {
  const [certificates, setCertificates] = useState([])

  useEffect(() => {
    fetchCertificates()
  }, [])

  const fetchCertificates = async () => {
    try {
      const { data } = await API.get('/certificate/all')
      setCertificates(data)
    } catch (err) {
      console.error(err)
    }
  }

  const downloadCertificate = (pdfUrl) => {
    window.open(`http://localhost:5000${pdfUrl}`, '_blank')
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">All Certificates</h1>
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Certificate ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Intern Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Domain</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Duration</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Issue Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {certificates.map((cert) => (
              <tr key={cert.certificate_id}>
                <td className="px-6 py-4 text-sm font-mono">{cert.cert_unique_id}</td>
                <td className="px-6 py-4 text-sm">{cert.intern_name}</td>
                <td className="px-6 py-4 text-sm">{cert.domain}</td>
                <td className="px-6 py-4 text-sm">{cert.duration}</td>
                <td className="px-6 py-4 text-sm">{new Date(cert.issue_date).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm">
                  <button
                    onClick={() => downloadCertificate(cert.pdf_url)}
                    className="text-indigo-600 hover:text-indigo-900"
                  >
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AdminLayout>
  )
}

export default CertificatesList
