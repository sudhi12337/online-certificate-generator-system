import pool from '../db/connection.js'

export const uploadTemplate = async (req, res) => {
  try {
    const { template_name, template_type } = req.body
    const image_url = '/uploads/templates/' + req.file.filename
    
    const [result] = await pool.query(
      'INSERT INTO templates (template_name, template_type, image_url) VALUES (?, ?, ?)',
      [template_name, template_type || 'internship', image_url]
    )
    
    res.status(201).json({ message: 'Template uploaded successfully', templateId: result.insertId })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getAllTemplates = async (req, res) => {
  try {
    const { type } = req.query
    let query = 'SELECT * FROM templates'
    const params = []
    
    if (type) {
      query += ' WHERE template_type = ?'
      params.push(type)
    }
    
    const [rows] = await pool.query(query, params)
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
