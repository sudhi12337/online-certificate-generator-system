import pool from '../db/connection.js'
import { generateCertificatePDF } from '../utils/pdfGenerator.js'
import { v4 as uuidv4 } from 'uuid'

export const createCertificate = async (req, res) => {
  try {
    const { intern_id, template_id } = req.body
    
    const [intern] = await pool.query('SELECT * FROM interns WHERE intern_id = ?', [intern_id])
    const [template] = await pool.query('SELECT * FROM templates WHERE template_id = ?', [template_id])
    
    if (intern.length === 0 || template.length === 0) {
      return res.status(404).json({ message: 'Intern or template not found' })
    }

    const certUniqueId = `CERT-${new Date().getFullYear()}-${uuidv4().substring(0, 8).toUpperCase()}`
    const issueDate = new Date()
    
    const pdfPath = await generateCertificatePDF({
      internName: intern[0].name,
      domain: intern[0].domain,
      duration: intern[0].duration,
      certId: certUniqueId,
      issueDate,
      templateUrl: template[0].image_url
    })

    const [result] = await pool.query(
      'INSERT INTO certificates (intern_id, intern_name, template_id, cert_unique_id, domain, duration, issue_date, pdf_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [intern_id, intern[0].name, template_id, certUniqueId, intern[0].domain, intern[0].duration, issueDate, pdfPath]
    )
    
    res.status(201).json({ 
      message: 'Certificate generated successfully', 
      certificateId: result.insertId,
      cert_unique_id: certUniqueId,
      pdf_url: pdfPath
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getAllCertificates = async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT c.*, 
             COALESCE(i.name, c.intern_name) as intern_name 
      FROM certificates c 
      LEFT JOIN interns i ON c.intern_id = i.intern_id
      ORDER BY c.created_at DESC
    `)
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getCertificateById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM certificates WHERE certificate_id = ?', [req.params.id])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Certificate not found' })
    }
    res.json(rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getCertificateByInternId = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM certificates WHERE intern_id = ? ORDER BY issue_date DESC LIMIT 1', [req.params.internId])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Certificate not found' })
    }
    res.json(rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const verifyCertificate = async (req, res) => {
  try {
    // First check if it's an internship certificate
    const [internRows] = await pool.query(`
      SELECT c.*, 
             COALESCE(i.name, c.intern_name) as intern_name 
      FROM certificates c 
      LEFT JOIN interns i ON c.intern_id = i.intern_id 
      WHERE c.cert_unique_id = ?
    `, [req.params.certId])
    
    if (internRows.length > 0) {
      return res.json({ valid: true, type: 'internship', ...internRows[0] })
    }
    
    // If not found, check if it's a course certificate
    const [courseRows] = await pool.query(`
      SELECT cc.*, 
             COALESCE(c.course_name, cc.course_name) as course_name,
             COALESCE(c.duration, cc.duration) as duration,
             COALESCE(c.trainer_name, cc.trainer_name) as trainer_name
      FROM course_certificates cc 
      LEFT JOIN courses c ON cc.course_id = c.course_id 
      WHERE cc.cert_unique_id = ?
    `, [req.params.certId])
    
    if (courseRows.length > 0) {
      return res.json({ valid: true, type: 'course', ...courseRows[0] })
    }
    
    // Certificate not found in either table
    res.json({ valid: false, message: 'Certificate not found' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
