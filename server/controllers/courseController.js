import pool from '../db/connection.js'

export const addCourse = async (req, res) => {
  try {
    const { course_name, duration, trainer_name, description } = req.body
    
    const [result] = await pool.query(
      'INSERT INTO courses (course_name, duration, trainer_name, description) VALUES (?, ?, ?, ?)',
      [course_name, duration, trainer_name, description || null]
    )
    
    res.status(201).json({ 
      message: 'Course added successfully', 
      courseId: result.insertId 
    })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getAllCourses = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses ORDER BY created_at DESC')
    res.json(rows)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const getCourseById = async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM courses WHERE course_id = ?', [req.params.id])
    if (rows.length === 0) {
      return res.status(404).json({ message: 'Course not found' })
    }
    res.json(rows[0])
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const updateCourse = async (req, res) => {
  try {
    const { course_name, duration, trainer_name, description } = req.body
    
    const [result] = await pool.query(
      'UPDATE courses SET course_name = ?, duration = ?, trainer_name = ?, description = ? WHERE course_id = ?',
      [course_name, duration, trainer_name, description || null, req.params.id]
    )
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Course not found' })
    }
    
    res.json({ message: 'Course updated successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

export const deleteCourse = async (req, res) => {
  try {
    const [result] = await pool.query('DELETE FROM courses WHERE course_id = ?', [req.params.id])
    
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Course not found' })
    }
    
    res.json({ message: 'Course deleted successfully' })
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}
