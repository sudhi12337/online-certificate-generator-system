import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from '../db/connection.js'

export const adminLogin = async (req, res) => {
  try {
    const { username, password } = req.body
    const [rows] = await pool.query('SELECT * FROM admins WHERE username = ?', [username])
    
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const admin = rows[0]
    const isMatch = await bcrypt.compare(password, admin.password)
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const token = jwt.sign({ id: admin.admin_id, type: 'admin' }, process.env.JWT_SECRET, { expiresIn: '24h' })
    res.json({ token, message: 'Login successful' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getStats = async (req, res) => {
  try {
    const [interns] = await pool.query('SELECT COUNT(*) as count FROM interns')
    const [certificates] = await pool.query('SELECT COUNT(*) as count FROM certificates')
    const [templates] = await pool.query('SELECT COUNT(*) as count FROM templates')
    const [courses] = await pool.query('SELECT COUNT(*) as count FROM courses')
    const [courseCertificates] = await pool.query('SELECT COUNT(*) as count FROM course_certificates')
    
    res.json({
      interns: interns[0].count,
      certificates: certificates[0].count,
      templates: templates[0].count,
      courses: courses[0].count,
      courseCertificates: courseCertificates[0].count
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
