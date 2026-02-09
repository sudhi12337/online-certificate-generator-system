// Demo mode API wrapper
import { 
  initializeMockData, 
  mockAdmins, 
  mockInterns,
  getMockInterns,
  getMockCourses,
  getMockTemplates,
  getMockCertificates,
  getMockCourseCertificates,
  addMockIntern,
  updateMockIntern,
  deleteMockIntern,
  addMockCourse,
  updateMockCourse,
  deleteMockCourse,
  addMockTemplate,
  generateMockCertificate,
  generateMockCourseCertificate,
  verifyMockCertificate,
  getInternCertificate
} from './mockData'

// Check if demo mode is enabled
export const isDemoMode = () => {
  return localStorage.getItem('demoMode') === 'true'
}

// Enable demo mode
export const enableDemoMode = () => {
  localStorage.setItem('demoMode', 'true')
  initializeMockData()
}

// Disable demo mode
export const disableDemoMode = () => {
  localStorage.removeItem('demoMode')
}

// Mock API responses
export const demoAPI = {
  // Admin login
  adminLogin: async (username, password) => {
    await new Promise(resolve => setTimeout(resolve, 500)) // Simulate network delay
    
    const admin = mockAdmins.find(a => a.username === username && a.password === password)
    if (!admin) {
      throw new Error('Invalid credentials')
    }
    
    return {
      token: 'demo-admin-token-' + Date.now(),
      message: 'Login successful'
    }
  },

  // Intern login
  internLogin: async (email, password) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const interns = getMockInterns()
    const intern = interns.find(i => i.email === email && i.password === password)
    if (!intern) {
      throw new Error('Invalid credentials')
    }
    
    return {
      token: 'demo-intern-token-' + Date.now(),
      internId: intern.intern_id,
      message: 'Login successful'
    }
  },

  // Get stats
  getStats: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    
    return {
      interns: getMockInterns().length,
      courses: getMockCourses().length,
      certificates: getMockCertificates().length,
      templates: getMockTemplates().length
    }
  },

  // Add intern
  addIntern: async (internData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newIntern = addMockIntern(internData)
    return {
      message: 'Intern added successfully',
      internId: newIntern.intern_id
    }
  },

  // Get all interns
  getAllInterns: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return getMockInterns()
  },

  // Get intern by ID
  getInternById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const interns = getMockInterns()
    const intern = interns.find(i => i.intern_id === parseInt(id))
    if (!intern) {
      throw new Error('Intern not found')
    }
    return intern
  },

  // Update intern
  updateIntern: async (id, internData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const updatedIntern = updateMockIntern(id, internData)
    return {
      message: 'Intern updated successfully',
      intern: updatedIntern
    }
  },

  // Delete intern
  deleteIntern: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    deleteMockIntern(id)
    return {
      message: 'Intern deleted successfully'
    }
  },

  // Add course
  addCourse: async (courseData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newCourse = addMockCourse(courseData)
    return {
      message: 'Course added successfully',
      courseId: newCourse.course_id
    }
  },

  // Get all courses
  getAllCourses: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return getMockCourses()
  },

  // Get course by ID
  getCourseById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const courses = getMockCourses()
    const course = courses.find(c => c.course_id === parseInt(id))
    if (!course) {
      throw new Error('Course not found')
    }
    return course
  },

  // Update course
  updateCourse: async (id, courseData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const updatedCourse = updateMockCourse(id, courseData)
    return {
      message: 'Course updated successfully',
      course: updatedCourse
    }
  },

  // Delete course
  deleteCourse: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    deleteMockCourse(id)
    return {
      message: 'Course deleted successfully'
    }
  },

  // Upload template
  uploadTemplate: async (templateData) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newTemplate = addMockTemplate({
      template_name: templateData.template_name,
      template_type: templateData.template_type || 'internship',
      image_url: '/uploads/templates/' + Date.now() + '.png'
    })
    
    return {
      message: 'Template uploaded successfully',
      templateId: newTemplate.template_id
    }
  },

  // Get all templates
  getAllTemplates: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return getMockTemplates()
  },

  // Generate certificate
  createCertificate: async (internId, templateId) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const certificate = generateMockCertificate(internId, templateId)
    return {
      message: 'Certificate generated successfully',
      certificateId: certificate.certificate_id,
      cert_unique_id: certificate.cert_unique_id,
      pdf_url: certificate.pdf_url
    }
  },

  // Get all certificates
  getAllCertificates: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return getMockCertificates()
  },

  // Get all course certificates
  getAllCourseCertificates: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    return getMockCourseCertificates()
  },

  // Create course certificate
  createCourseCertificate: async (data) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    const certificate = generateMockCourseCertificate(data.student_name, data.course_id, data.template_id)
    return {
      message: 'Course certificate generated successfully',
      certificateId: certificate.course_cert_id,
      cert_unique_id: certificate.cert_unique_id,
      pdf_url: certificate.pdf_url
    }
  },

  // Get certificate by intern ID
  getCertificateByInternId: async (internId) => {
    await new Promise(resolve => setTimeout(resolve, 300))
    const certificate = getInternCertificate(internId)
    if (!certificate) {
      throw new Error('Certificate not found')
    }
    return certificate
  },

  // Verify certificate
  verifyCertificate: async (certId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    const certificate = verifyMockCertificate(certId)
    
    if (!certificate) {
      return { valid: false, message: 'Certificate not found' }
    }
    
    return { valid: true, ...certificate }
  }
}
