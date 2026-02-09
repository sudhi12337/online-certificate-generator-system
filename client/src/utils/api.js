import axios from 'axios'
import { isDemoMode, demoAPI } from './demoMode'

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
})

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Wrapper to use demo mode or real API
const apiWrapper = {
  get: async (url) => {
    if (isDemoMode()) {
      // Handle demo mode routes
      if (url === '/admin/stats') return { data: await demoAPI.getStats() }
      if (url === '/intern/all') return { data: await demoAPI.getAllInterns() }
      if (url === '/template/all') return { data: await demoAPI.getAllTemplates() }
      if (url === '/certificate/all') return { data: await demoAPI.getAllCertificates() }
      if (url === '/course/all') return { data: await demoAPI.getAllCourses() }
      if (url === '/course-certificate/all') return { data: await demoAPI.getAllCourseCertificates() }
      if (url.startsWith('/intern/')) {
        const id = url.split('/')[2]
        return { data: await demoAPI.getInternById(id) }
      }
      if (url.startsWith('/certificate/intern/')) {
        const id = url.split('/')[3]
        return { data: await demoAPI.getCertificateByInternId(id) }
      }
      if (url.startsWith('/certificate/verify/')) {
        const certId = url.split('/')[3]
        return { data: await demoAPI.verifyCertificate(certId) }
      }
      if (url.startsWith('/course/')) {
        const id = url.split('/')[2]
        return { data: await demoAPI.getCourseById(id) }
      }
    }
    return API.get(url)
  },
  
  post: async (url, data) => {
    if (isDemoMode()) {
      // Handle demo mode routes
      if (url === '/admin/login') return { data: await demoAPI.adminLogin(data.username, data.password) }
      if (url === '/intern/login') return { data: await demoAPI.internLogin(data.email, data.password) }
      if (url === '/intern/add') return { data: await demoAPI.addIntern(data) }
      if (url === '/template/upload') return { data: await demoAPI.uploadTemplate(data) }
      if (url === '/certificate/create') return { data: await demoAPI.createCertificate(data.intern_id, data.template_id) }
      if (url === '/course/add') return { data: await demoAPI.addCourse(data) }
      if (url === '/course-certificate/create') return { data: await demoAPI.createCourseCertificate(data) }
    }
    return API.post(url, data)
  },
  
  put: async (url, data) => {
    if (isDemoMode()) {
      if (url.startsWith('/intern/')) {
        const id = url.split('/')[2]
        return { data: await demoAPI.updateIntern(id, data) }
      }
      if (url.startsWith('/course/')) {
        const id = url.split('/')[2]
        return { data: await demoAPI.updateCourse(id, data) }
      }
    }
    return API.put(url, data)
  },
  
  delete: async (url) => {
    if (isDemoMode()) {
      if (url.startsWith('/intern/')) {
        const id = url.split('/')[2]
        return { data: await demoAPI.deleteIntern(id) }
      }
      if (url.startsWith('/course/')) {
        const id = url.split('/')[2]
        return { data: await demoAPI.deleteCourse(id) }
      }
    }
    return API.delete(url)
  }
}

export default apiWrapper
