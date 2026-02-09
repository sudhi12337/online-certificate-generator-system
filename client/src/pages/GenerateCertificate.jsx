import { useState, useEffect } from 'react'
import AdminLayout from '../components/AdminLayout'
import API from '../utils/api'

function GenerateCertificate() {
  const [certificateType, setCertificateType] = useState('internship')
  const [interns, setInterns] = useState([])
  const [courses, setCourses] = useState([])
  const [templates, setTemplates] = useState([])
  const [selectedIntern, setSelectedIntern] = useState('')
  const [selectedCourse, setSelectedCourse] = useState('')
  const [studentName, setStudentName] = useState('')
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchInterns()
    fetchCourses()
  }, [])

  useEffect(() => {
    fetchTemplates()
  }, [certificateType])

  const fetchInterns = async () => {
    try {
      const { data } = await API.get('/intern/all')
      setInterns(data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchCourses = async () => {
    try {
      const { data } = await API.get('/course/all')
      setCourses(data)
    } catch (err) {
      console.error(err)
    }
  }

  const fetchTemplates = async () => {
    try {
      const { data } = await API.get(`/template/all?type=${certificateType}`)
      setTemplates(data)
    } catch (err) {
      console.error(err)
    }
  }

  const handleGenerate = async (e) => {
    e.preventDefault()
    setLoading(true)
    try {
      if (certificateType === 'internship') {
        const { data } = await API.post('/certificate/create', {
          intern_id: selectedIntern,
          template_id: selectedTemplate
        })
        setMessage(`Internship certificate generated successfully! ID: ${data.cert_unique_id}`)
        setSelectedIntern('')
      } else {
        const { data } = await API.post('/course-certificate/create', {
          student_name: studentName,
          course_id: selectedCourse,
          template_id: selectedTemplate
        })
        setMessage(`Course certificate generated successfully! ID: ${data.cert_unique_id}`)
        setStudentName('')
        setSelectedCourse('')
      }
      setSelectedTemplate('')
    } catch (err) {
      setMessage(err.response?.data?.message || 'Failed to generate certificate')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminLayout>
      <h1 className="text-3xl font-bold mb-8">Generate Certificate</h1>
      {message && (
        <div className={`p-4 rounded mb-4 ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {message}
        </div>
      )}
      <div className="bg-white p-8 rounded-lg shadow-md max-w-2xl">
        <form onSubmit={handleGenerate}>
          <div className="mb-4">
            <label className="block text-gray-700 mb-2">Certificate Type</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={certificateType}
              onChange={(e) => {
                setCertificateType(e.target.value)
                setSelectedTemplate('')
              }}
            >
              <option value="internship">Internship Certificate</option>
              <option value="course">Course Certificate</option>
            </select>
          </div>

          {certificateType === 'internship' ? (
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Select Intern</label>
              <select
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={selectedIntern}
                onChange={(e) => setSelectedIntern(e.target.value)}
                required
              >
                <option value="">Choose an intern</option>
                {interns.map((intern) => (
                  <option key={intern.intern_id} value={intern.intern_id}>
                    {intern.name} - {intern.domain}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Student Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  required
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Select Course</label>
                <select
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                  required
                >
                  <option value="">Choose a course</option>
                  {courses.map((course) => (
                    <option key={course.course_id} value={course.course_id}>
                      {course.course_name} - {course.duration} - Trainer: {course.trainer_name}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}

          <div className="mb-6">
            <label className="block text-gray-700 mb-2">Select Template</label>
            <select
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={selectedTemplate}
              onChange={(e) => setSelectedTemplate(e.target.value)}
              required
            >
              <option value="">Choose a template</option>
              {templates.map((template) => (
                <option key={template.template_id} value={template.template_id}>
                  {template.template_name}
                </option>
              ))}
            </select>
          </div>
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full text-white py-2 rounded-lg transition disabled:bg-gray-400 ${
              certificateType === 'internship' 
                ? 'bg-indigo-600 hover:bg-indigo-700' 
                : 'bg-orange-600 hover:bg-orange-700'
            }`}
          >
            {loading ? 'Generating...' : 'Generate Certificate'}
          </button>
        </form>
      </div>
    </AdminLayout>
  )
}

export default GenerateCertificate
