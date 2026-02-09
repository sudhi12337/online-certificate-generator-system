import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import API from '../utils/api'

function VerifyCertificate() {
  const { certId: urlCertId } = useParams()
  const [certId, setCertId] = useState(urlCertId || '')
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (urlCertId) {
      setCertId(urlCertId)
      verifyFromUrl(urlCertId)
    }
  }, [urlCertId])

  const verifyFromUrl = async (id) => {
    setLoading(true)
    try {
      const { data } = await API.get(`/certificate/verify/${id}`)
      setResult(data)
    } catch (err) {
      setResult({ valid: false, message: 'Certificate not found' })
    } finally {
      setLoading(false)
    }
  }

  const handleVerify = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      const { data } = await API.get(`/certificate/verify/${certId}`)
      setResult(data)
    } catch (err) {
      setResult({ valid: false, message: 'Certificate not found' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-500 to-teal-600 py-12">
      <div className="container mx-auto px-6">
        <div className="bg-white p-8 rounded-lg shadow-2xl max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-center mb-8">🔍 Verify Certificate</h1>
          
          {!urlCertId && (
            <form onSubmit={handleVerify} className="mb-6">
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Enter Certificate ID</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={certId}
                  onChange={(e) => setCertId(e.target.value)}
                  placeholder="e.g., CERT-2024-XXXXX or COURSE-2024-XXXXX"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition disabled:bg-gray-400"
              >
                {loading ? 'Verifying...' : 'Verify Certificate'}
              </button>
            </form>
          )}

          {loading && urlCertId && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
              <p className="mt-4 text-gray-600">Verifying certificate...</p>
            </div>
          )}

          {result && !loading && (
            <div className={`p-6 rounded-lg ${result.valid ? 'bg-green-100 border-2 border-green-300' : 'bg-red-100 border-2 border-red-300'}`}>
              {result.valid ? (
                <>
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-green-600 text-white rounded-full p-3">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-green-800 mb-4 text-center">Certificate Verified Successfully</h2>
                  <div className="bg-white p-4 rounded-lg space-y-3 text-gray-800">
                    {result.type === 'internship' ? (
                      <>
                        <div className="border-b pb-2">
                          <p className="text-xs uppercase text-green-700 font-semibold mb-1">Certificate Type</p>
                          <p className="text-lg font-bold text-green-800">Internship Certificate</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Certificate ID</p>
                            <p className="font-semibold">{result.cert_unique_id}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Status</p>
                            <p className="font-semibold text-green-600">VALID</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase">Intern Name</p>
                          <p className="font-semibold text-lg">{result.intern_name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase">Internship Domain</p>
                          <p className="font-semibold">{result.domain}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Duration</p>
                            <p className="font-semibold">{result.duration}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Issue Date</p>
                            <p className="font-semibold">{new Date(result.issue_date).toLocaleDateString()}</p>
                          </div>
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="border-b pb-2">
                          <p className="text-xs uppercase text-orange-700 font-semibold mb-1">Certificate Type</p>
                          <p className="text-lg font-bold text-orange-800">Course Completion Certificate</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Certificate ID</p>
                            <p className="font-semibold">{result.cert_unique_id}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Status</p>
                            <p className="font-semibold text-green-600">VALID</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase">Student Name</p>
                          <p className="font-semibold text-lg">{result.student_name}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase">Course Name</p>
                          <p className="font-semibold">{result.course_name}</p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Duration</p>
                            <p className="font-semibold">{result.duration}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 uppercase">Trainer</p>
                            <p className="font-semibold">{result.trainer_name}</p>
                          </div>
                        </div>
                        <div>
                          <p className="text-xs text-gray-500 uppercase">Issue Date</p>
                          <p className="font-semibold">{new Date(result.issue_date).toLocaleDateString()}</p>
                        </div>
                      </>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center justify-center mb-4">
                    <div className="bg-red-600 text-white rounded-full p-3">
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-red-800 mb-2 text-center">Invalid Certificate</h2>
                  <p className="text-red-900 text-center">{result.message || 'Certificate Not Found / Invalid QR'}</p>
                </>
              )}
            </div>
          )}

          <div className="mt-6 text-center">
            <Link to="/student/certificates" className="text-green-600 hover:underline mr-4">View Course Certificates</Link>
            <Link to="/admin/login" className="text-green-600 hover:underline mr-4">Admin Login</Link>
            <Link to="/intern/login" className="text-green-600 hover:underline">Intern Login</Link>
          </div>
        </div>

        {/* Demo Credentials Section */}
        <div className="bg-blue-50 border-2 border-blue-200 p-6 rounded-lg shadow-lg max-w-2xl mx-auto mt-6">
          <h2 className="text-xl font-bold text-blue-800 mb-4 text-center">🔑 Demo Credentials</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {/* Admin Credentials */}
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-purple-700 mb-2 flex items-center">
                <span className="mr-2">👨‍💼</span> Admin Login
              </h3>
              <div className="text-sm space-y-1">
                <p><span className="font-medium text-gray-700">Username:</span> <code className="bg-gray-100 px-2 py-1 rounded">admin</code></p>
                <p><span className="font-medium text-gray-700">Password:</span> <code className="bg-gray-100 px-2 py-1 rounded">admin123</code></p>
              </div>
              <Link 
                to="/admin/login" 
                className="mt-3 block text-center bg-purple-600 text-white py-1.5 rounded hover:bg-purple-700 transition text-sm"
              >
                Go to Admin Login
              </Link>
            </div>

            {/* Intern Credentials */}
            <div className="bg-white p-4 rounded-lg border border-blue-200">
              <h3 className="font-semibold text-blue-700 mb-2 flex items-center">
                <span className="mr-2">👨‍🎓</span> Intern Login
              </h3>
              <div className="text-sm space-y-1">
                <p><span className="font-medium text-gray-700">Email:</span> <code className="bg-gray-100 px-2 py-1 rounded text-xs">john@example.com</code></p>
                <p><span className="font-medium text-gray-700">Password:</span> <code className="bg-gray-100 px-2 py-1 rounded">intern123</code></p>
              </div>
              <Link 
                to="/intern/login" 
                className="mt-3 block text-center bg-blue-600 text-white py-1.5 rounded hover:bg-blue-700 transition text-sm"
              >
                Go to Intern Login
              </Link>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 text-center text-sm text-blue-700">
            <p className="font-medium">💡 More Demo Interns:</p>
            <p className="text-xs mt-1">
              jane@example.com • mike@example.com (Password: intern123)
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VerifyCertificate
