import pool from '../db/connection.js'
import { generateCourseCertificatePDF } from '../utils/pdfGenerator.js'
import { v4 as uuidv4 } from 'uuid'

export const createCourseCertificate = async (req, res) => {
  try {
    const { student_name, course_id, template_id } = req.body
    
    const [course] = await pool.query('SELECT * FROM courses WHERE course_id = ?', [course_id])
    const [template] = await pool.query('SELECT * FROM templates WHERE template_id = ? AND template_type = "course"', [template_id])
    
    if (course.length === 0 || template.length === 0) {
      return res.status(404).json({ message: 'Course or template not found' })
    }

    const certUniqueId = `COURSE-${new Date().getFullYear()}-${uuidv4().substring(0, 8).toUpperCase()}`
    const issueDate = new Date()
    
    const pdfPath = await generateCourseCertificatePDF({
      studentName: student_name,
      courseName: course[0].course_name,
      duration: course[0].duration,
      trainerName: course[0].trainer_name,
      certId: certUniqueId,
      issueDate,
      templateUrl: template[0].image_url
    })

    const [result] = await pool.query(
      'INSERT INTO course_certificates (student_name, course_id, course_name, duration, trainer_name, template_id, cert_unique_id, issue_date, pdf_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [student_name, course_id, course[0].course_name, course[0].duration, course[0].trainer_name, template_id, certUniqueId, issueDate, pdfPath]
    )
    
    res.status(201).json({ 
      message: 'Course certificate generated successfully', 
      certificateId: result.insertId,
      cert_unique_id: certUniqueId,
      pdf_url: pdfPath
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getAllCourseCertificates = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT cc.*, 
             COALESCE(c.course_name, cc.course_name) as course_name,
             COALESCE(c.trainer_name, cc.trainer_name) as trainer_name
      FROM course_certificates cc 
      LEFT JOIN courses c ON cc.course_id = c.course_id
      ORDER BY cc.issue_date DESC
    `)
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getCourseCertificateById = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT cc.*, 
             COALESCE(c.course_name, cc.course_name) as course_name,
             COALESCE(c.duration, cc.duration) as duration,
             COALESCE(c.trainer_name, cc.trainer_name) as trainer_name
      FROM course_certificates cc 
      LEFT JOIN courses c ON cc.course_id = c.course_id 
      WHERE cc.course_cert_id = ?
    `, [req.params.id])
    
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Certificate not found' })
    }
    res.json(rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const verifyCourseCertificate = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT cc.*, 
             COALESCE(c.course_name, cc.course_name) as course_name,
             COALESCE(c.duration, cc.duration) as duration,
             COALESCE(c.trainer_name, cc.trainer_name) as trainer_name
      FROM course_certificates cc 
      LEFT JOIN courses c ON cc.course_id = c.course_id 
      WHERE cc.cert_unique_id = ?
    `, [req.params.certId])
    
    if (rows.length === 0) {
      return res.json({ valid: false, message: 'Certificate not found', type: 'course' })
    }
    
    res.json({ valid: true, type: 'course', ...rows[0] })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
