import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import pool from '../db/connection.js'

export const internLogin = async (req, res) => {
  try {
    const { email, password } = req.body
    const [rows] = await pool.query('SELECT * FROM interns WHERE email = ?', [email])
    
    if (rows.length === 0) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const intern = rows[0]
    const isMatch = await bcrypt.compare(password, intern.password)
    
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' })
    }

    const token = jwt.sign({ id: intern.intern_id, type: 'intern' }, process.env.JWT_SECRET, { expiresIn: '24h' })
    res.json({ token, internId: intern.intern_id, message: 'Login successful' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const addIntern = async (req, res) => {
  try {
    const { name, email, phone, domain, duration, supervisor_name, password } = req.body
    const hashedPassword = await bcrypt.hash(password, 10)
    
    const [result] = await pool.query(
      'INSERT INTO interns (name, email, phone, domain, duration, supervisor_name, password) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [name, email, phone || null, domain, duration, supervisor_name || null, hashedPassword]
    )
    
    res.status(201).json({ message: 'Intern added successfully', internId: result.insertId })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getAllInterns = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT intern_id, name, email, phone, domain, duration, supervisor_name, created_at FROM interns ORDER BY created_at DESC')
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getInternById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT intern_id, name, email, phone, domain, duration, supervisor_name FROM interns WHERE intern_id = ?', [req.params.id])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Intern not found' })
    }
    res.json(rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const updateIntern = async (req, res) => {
  try {
    const { name, email, phone, domain, duration, supervisor_name } = req.body
    
    const [result] = await pool.query(
      'UPDATE interns SET name = ?, email = ?, phone = ?, domain = ?, duration = ?, supervisor_name = ? WHERE intern_id = ?',
      [name, email, phone || null, domain, duration, supervisor_name || null, req.params.id]
    )
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Intern not found' })
    }
    
    res.json({ message: 'Intern updated successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const deleteIntern = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM interns WHERE intern_id = ?', [req.params.id])
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Intern not found' })
    }
    
    res.json({ message: 'Intern deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
