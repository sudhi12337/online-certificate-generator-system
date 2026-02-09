// Mock data for testing without backend
export const mockAdmins = [
  {
    admin_id: 1,
    username: 'admin',
    password: 'admin123'
  }
]

export const mockInterns = [
  {
    intern_id: 1,
    name: 'John Doe',
    email: 'john@example.com',
    phone: '+1234567890',
    domain: 'Web Development',
    duration: '3 months',
    supervisor_name: 'Dr. Sarah Wilson',
    password: 'intern123',
    created_at: new Date('2024-01-15').toISOString()
  },
  {
    intern_id: 2,
    name: 'Jane Smith',
    email: 'jane@example.com',
    phone: '+1234567891',
    domain: 'Data Science',
    duration: '6 months',
    supervisor_name: 'Prof. Michael Brown',
    password: 'intern123',
    created_at: new Date('2024-01-20').toISOString()
  },
  {
    intern_id: 3,
    name: 'Mike Johnson',
    email: 'mike@example.com',
    phone: '+1234567892',
    domain: 'Mobile Development',
    duration: '4 months',
    supervisor_name: 'Dr. Emily Davis',
    password: 'intern123',
    created_at: new Date('2024-02-01').toISOString()
  }
]

export const mockCourses = [
  {
    course_id: 1,
    course_name: 'Full Stack Web Development',
    duration: '12 weeks',
    trainer_name: 'John Smith',
    description: 'Complete web development bootcamp covering frontend and backend',
    created_at: new Date('2024-01-10').toISOString()
  },
  {
    course_id: 2,
    course_name: 'Data Science with Python',
    duration: '8 weeks',
    trainer_name: 'Dr. Sarah Johnson',
    description: 'Learn data analysis, machine learning, and visualization',
    created_at: new Date('2024-01-15').toISOString()
  },
  {
    course_id: 3,
    course_name: 'Mobile App Development',
    duration: '10 weeks',
    trainer_name: 'Mike Williams',
    description: 'Build iOS and Android apps with React Native',
    created_at: new Date('2024-02-01').toISOString()
  }
]

export const mockTemplates = [
  {
    template_id: 1,
    template_name: 'Default Template',
    template_type: 'internship',
    image_url: '/uploads/templates/default.png',
    created_at: new Date().toISOString()
  },
  {
    template_id: 2,
    template_name: 'Modern Template',
    template_type: 'internship',
    image_url: '/uploads/templates/modern.png',
    created_at: new Date().toISOString()
  }
]

export const mockCertificates = [
  {
    certificate_id: 1,
    intern_id: 1,
    intern_name: 'John Doe',
    template_id: 1,
    cert_unique_id: 'CERT-2024-A1B2C3D4',
    domain: 'Web Development',
    duration: '3 months',
    issue_date: '2024-02-01',
    pdf_url: '/certificates/CERT-2024-A1B2C3D4.pdf'
  },
  {
    certificate_id: 2,
    intern_id: 2,
    intern_name: 'Jane Smith',
    template_id: 1,
    cert_unique_id: 'CERT-2024-E5F6G7H8',
    domain: 'Data Science',
    duration: '6 months',
    issue_date: '2024-02-05',
    pdf_url: '/certificates/CERT-2024-E5F6G7H8.pdf'
  }
]

// Initialize localStorage with mock data
export const initializeMockData = () => {
  if (!localStorage.getItem('mockInterns')) {
    localStorage.setItem('mockInterns', JSON.stringify(mockInterns))
  }
  if (!localStorage.getItem('mockCourses')) {
    localStorage.setItem('mockCourses', JSON.stringify(mockCourses))
  }
  if (!localStorage.getItem('mockTemplates')) {
    localStorage.setItem('mockTemplates', JSON.stringify(mockTemplates))
  }
  if (!localStorage.getItem('mockCertificates')) {
    localStorage.setItem('mockCertificates', JSON.stringify(mockCertificates))
  }
  if (!localStorage.getItem('mockCourseCertificates')) {
    localStorage.setItem('mockCourseCertificates', JSON.stringify([]))
  }
}

// Get data from localStorage
export const getMockInterns = () => {
  return JSON.parse(localStorage.getItem('mockInterns') || '[]')
}

export const getMockCourses = () => {
  return JSON.parse(localStorage.getItem('mockCourses') || '[]')
}

export const getMockTemplates = () => {
  return JSON.parse(localStorage.getItem('mockTemplates') || '[]')
}

export const getMockCertificates = () => {
  return JSON.parse(localStorage.getItem('mockCertificates') || '[]')
}

export const getMockCourseCertificates = () => {
  return JSON.parse(localStorage.getItem('mockCourseCertificates') || '[]')
}

// Add new intern
export const addMockIntern = (intern) => {
  const interns = getMockInterns()
  const newIntern = {
    ...intern,
    intern_id: interns.length > 0 ? Math.max(...interns.map(i => i.intern_id)) + 1 : 1,
    created_at: new Date().toISOString()
  }
  interns.push(newIntern)
  localStorage.setItem('mockInterns', JSON.stringify(interns))
  return newIntern
}

// Update intern
export const updateMockIntern = (internId, updatedData) => {
  const interns = getMockInterns()
  const index = interns.findIndex(i => i.intern_id === parseInt(internId))
  if (index === -1) {
    throw new Error('Intern not found')
  }
  interns[index] = { ...interns[index], ...updatedData }
  localStorage.setItem('mockInterns', JSON.stringify(interns))
  return interns[index]
}

// Delete intern
export const deleteMockIntern = (internId) => {
  const interns = getMockInterns()
  const filtered = interns.filter(i => i.intern_id !== parseInt(internId))
  if (filtered.length === interns.length) {
    throw new Error('Intern not found')
  }
  localStorage.setItem('mockInterns', JSON.stringify(filtered))
  return true
}

// Add new course
export const addMockCourse = (course) => {
  const courses = getMockCourses()
  const newCourse = {
    ...course,
    course_id: courses.length > 0 ? Math.max(...courses.map(c => c.course_id)) + 1 : 1,
    created_at: new Date().toISOString()
  }
  courses.push(newCourse)
  localStorage.setItem('mockCourses', JSON.stringify(courses))
  return newCourse
}

// Update course
export const updateMockCourse = (courseId, updatedData) => {
  const courses = getMockCourses()
  const index = courses.findIndex(c => c.course_id === parseInt(courseId))
  if (index === -1) {
    throw new Error('Course not found')
  }
  courses[index] = { ...courses[index], ...updatedData }
  localStorage.setItem('mockCourses', JSON.stringify(courses))
  return courses[index]
}

// Delete course
export const deleteMockCourse = (courseId) => {
  const courses = getMockCourses()
  const filtered = courses.filter(c => c.course_id !== parseInt(courseId))
  if (filtered.length === courses.length) {
    throw new Error('Course not found')
  }
  localStorage.setItem('mockCourses', JSON.stringify(filtered))
  return true
}

// Add new template
export const addMockTemplate = (template) => {
  const templates = getMockTemplates()
  const newTemplate = {
    ...template,
    template_id: templates.length + 1,
    created_at: new Date().toISOString()
  }
  templates.push(newTemplate)
  localStorage.setItem('mockTemplates', JSON.stringify(templates))
  return newTemplate
}

// Generate certificate
export const generateMockCertificate = (internId, templateId) => {
  const interns = getMockInterns()
  const templates = getMockTemplates()
  const certificates = getMockCertificates()
  
  const intern = interns.find(i => i.intern_id === parseInt(internId))
  const template = templates.find(t => t.template_id === parseInt(templateId))
  
  if (!intern || !template) {
    throw new Error('Intern or template not found')
  }
  
  const certId = `CERT-2024-${Math.random().toString(36).substring(2, 10).toUpperCase()}`
  
  const newCertificate = {
    certificate_id: certificates.length + 1,
    intern_id: intern.intern_id,
    intern_name: intern.name,
    template_id: template.template_id,
    cert_unique_id: certId,
    domain: intern.domain,
    duration: intern.duration,
    issue_date: new Date().toISOString().split('T')[0],
    pdf_url: `/certificates/${certId}.pdf`
  }
  
  certificates.push(newCertificate)
  localStorage.setItem('mockCertificates', JSON.stringify(certificates))
  return newCertificate
}

// Verify certificate
export const verifyMockCertificate = (certId) => {
  const certificates = getMockCertificates()
  return certificates.find(c => c.cert_unique_id === certId)
}

// Get intern's certificate
export const getInternCertificate = (internId) => {
  const certificates = getMockCertificates()
  return certificates.find(c => c.intern_id === parseInt(internId))
}

// Generate course certificate
export const generateMockCourseCertificate = (studentName, courseId, templateId) => {
  const courses = getMockCourses()
  const templates = getMockTemplates()
  const courseCertificates = getMockCourseCertificates()
  
  const course = courses.find(c => c.course_id === parseInt(courseId))
  const template = templates.find(t => t.template_id === parseInt(templateId))
  
  if (!course || !template) {
    throw new Error('Course or template not found')
  }
  
  const certId = `COURSE-2024-${Math.random().toString(36).substring(2, 10).toUpperCase()}`
  
  const newCertificate = {
    course_cert_id: courseCertificates.length + 1,
    student_name: studentName,
    course_id: course.course_id,
    course_name: course.course_name,
    duration: course.duration,
    trainer_name: course.trainer_name,
    template_id: template.template_id,
    cert_unique_id: certId,
    issue_date: new Date().toISOString().split('T')[0],
    pdf_url: `/certificates/${certId}.pdf`,
    created_at: new Date().toISOString()
  }
  
  courseCertificates.push(newCertificate)
  localStorage.setItem('mockCourseCertificates', JSON.stringify(courseCertificates))
  return newCertificate
}
