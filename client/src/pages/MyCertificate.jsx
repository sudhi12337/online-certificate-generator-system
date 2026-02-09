import { useState, useEffect } from 'react'
import InternLayout from '../components/InternLayout'
import API from '../utils/api'
import QRCode from 'qrcode'

function MyCertificate() {
  const [certificate, setCertificate] = useState(null)
  const [loading, setLoading] = useState(true)
  const [qrCodeUrl, setQrCodeUrl] = useState('')

  useEffect(() => {
    fetchCertificate()
  }, [])

  useEffect(() => {
    if (certificate) {
      generateQRCode()
    }
  }, [certificate])

  const fetchCertificate = async () => {
    try {
      const internId = localStorage.getItem('internId')
      const { data } = await API.get(`/certificate/intern/${internId}`)
      setCertificate(data)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const generateQRCode = async () => {
    try {
      const verificationUrl = `${window.location.origin}/verify/${certificate.cert_unique_id}`
      const qrDataUrl = await QRCode.toDataURL(verificationUrl, {
        width: 200,
        margin: 2,
        color: {
          dark: '#1e3a8a',
          light: '#FFFFFF'
        }
      })
      setQrCodeUrl(qrDataUrl)
    } catch (err) {
      console.error('QR Code generation error:', err)
    }
  }

  const downloadCertificate = () => {
    window.open(`http://localhost:5000${certificate.pdf_url}`, '_blank')
  }

  const viewCertificate = () => {
    window.open(`http://localhost:5000${certificate.pdf_url}`, '_blank')
  }

  if (loading) return <InternLayout><div className="text-center py-8">Loading...</div></InternLayout>

  if (!certificate) {
    return (
      <InternLayout>
        <div className="bg-yellow-100 text-yellow-800 p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-2">No Certificate Yet</h2>
          <p>Your certificate has not been generated yet. Please contact the admin.</p>
        </div>
      </InternLayout>
    )
  }

  return (
    <InternLayout>
      <h1 className="text-3xl font-bold mb-8">My Certificate</h1>
      
      {/* Premium Certificate Preview Card */}
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl shadow-xl border-2 border-blue-200">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Certificate Details */}
          <div className="md:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-600">
              <h3 className="text-2xl font-bold text-blue-900 mb-4 flex items-center">
                <svg className="w-6 h-6 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"/>
                  <path fillRule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm3 4a1 1 0 000 2h.01a1 1 0 100-2H7zm3 0a1 1 0 000 2h3a1 1 0 100-2h-3zm-3 4a1 1 0 100 2h.01a1 1 0 100-2H7zm3 0a1 1 0 100 2h3a1 1 0 100-2h-3z" clipRule="evenodd"/>
                </svg>
                Certificate Details
              </h3>
              <div className="space-y-3">
                <div className="flex items-start">
                  <span className="font-semibold text-gray-700 w-32">Certificate ID:</span>
                  <span className="text-blue-600 font-mono font-bold">{certificate.cert_unique_id}</span>
                </div>
                <div className="flex items-start">
                  <span className="font-semibold text-gray-700 w-32">Domain:</span>
                  <span className="text-gray-900">{certificate.domain}</span>
                </div>
                <div className="flex items-start">
                  <span className="font-semibold text-gray-700 w-32">Duration:</span>
                  <span className="text-gray-900">{certificate.duration}</span>
                </div>
                <div className="flex items-start">
                  <span className="font-semibold text-gray-700 w-32">Issue Date:</span>
                  <span className="text-gray-900">{new Date(certificate.issue_date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex gap-4">
              <button
                onClick={downloadCertificate}
                className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition shadow-lg flex items-center justify-center gap-2 font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                Download PDF
              </button>
              <button
                onClick={viewCertificate}
                className="flex-1 bg-white text-blue-600 border-2 border-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 transition shadow-lg flex items-center justify-center gap-2 font-semibold"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                View Certificate
              </button>
            </div>
          </div>

          {/* QR Code Section */}
          <div className="flex flex-col items-center justify-center">
            <div className="bg-white p-6 rounded-lg shadow-lg border-4 border-blue-600">
              <h4 className="text-center font-bold text-blue-900 mb-3">Verification QR Code</h4>
              {qrCodeUrl ? (
                <img src={qrCodeUrl} alt="Certificate QR Code" className="w-48 h-48" />
              ) : (
                <div className="w-48 h-48 bg-gray-200 animate-pulse rounded"></div>
              )}
              <p className="text-xs text-center text-gray-600 mt-3">Scan to verify authenticity</p>
            </div>
            <div className="mt-4 text-center">
              <p className="text-sm text-gray-700 font-semibold">✓ Digitally Verified</p>
              <p className="text-xs text-gray-500">Blockchain Protected</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="mt-6 bg-blue-100 border-l-4 border-blue-600 p-4 rounded">
          <div className="flex items-start">
            <svg className="w-5 h-5 text-blue-600 mt-0.5 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"/>
            </svg>
            <div>
              <p className="text-sm font-semibold text-blue-900">Premium Certificate Design</p>
              <p className="text-xs text-blue-700 mt-1">Your certificate features elegant borders, decorative corners, professional fonts, signature sections, and a verification QR code embedded in the PDF.</p>
            </div>
          </div>
        </div>
      </div>
    </InternLayout>
  )
}

export default MyCertificate
