import { useState } from 'react'
import { Link } from 'react-router-dom'
import API from '../utils/api'

function StudentCertificates() {
  const [studentName, setStudentName] = useState('')
  const [certificates, setCertificates] = useState([])
  const [loading, setLoading] = useState(false)
  const [searched, setSearched] = useState(false)

  const handleSearch = async (e) => {
    e.preventDefault()
    setLoading(true)
    setSearched(true)
    try {
      const { data } = await API.get('/course-certificate/all')
      const filtered = data.filter(cert => 
        cert.student_name.toLowerCase().includes(studentName.toLowerCase())
      )
      setCertificates(filtered)
    } catch (err) {
      console.error(err)
      setCertificates([])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-500 to-red-600 py-12">
      <div className="container mx-auto px-6">
        <div className="bg-white p-8 rounded-lg shadow-2xl max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">My Course Certificates</h1>
          
          <form onSubmit={handleSearch} className="mb-6">
            <div className="flex gap-2">
              <input
                type="text"
                className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Enter your name"
                required
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-orange-600 text-white px-6 py-2 rounded-lg hover:bg-orange-700 transition disabled:bg-gray-400"
              >
                {loading ? 'Searching...' : 'Search'}
              </button>
            </div>
          </form>

          {searched && (
            <div>
              {certificates.length > 0 ? (
                <div className="space-y-4">
                  {certificates.map((cert) => (
                    <div key={cert.course_cert_id} className="border rounded-lg p-4 hover:shadow-md transition">
                      <h3 className="text-xl font-bold text-orange-800">{cert.course_name}</h3>
                      <div className="mt-2 space-y-1 text-gray-700">
                        <p><span className="font-semibold">Certificate ID:</span> {cert.cert_unique_id}</p>
                        <p><span className="font-semibold">Trainer:</span> {cert.trainer_name}</p>
                        <p><span className="font-semibold">Duration:</span> {cert.duration}</p>
                        <p><span className="font-semibold">Issue Date:</span> {new Date(cert.issue_date).toLocaleDateString()}</p>
                      </div>
                      <a
                        href={`http://localhost:5000${cert.pdf_url}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block mt-3 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700"
                      >
                        Download Certificate
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  No certificates found for "{studentName}"
                </div>
              )}
            </div>
          )}

          <div className="mt-6 text-center">
            <Link to="/verify" className="text-orange-600 hover:underline mr-4">Verify Certificate</Link>
            <Link to="/intern/login" className="text-orange-600 hover:underline">Intern Login</Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentCertificates
