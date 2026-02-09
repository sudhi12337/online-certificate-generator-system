import express from 'express'
import { 
  addCourse, 
  getAllCourses, 
  getCourseById, 
  updateCourse, 
  deleteCourse 
} from '../controllers/courseController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/add', verifyToken, addCourse)
router.get('/all', verifyToken, getAllCourses)
router.get('/:id', verifyToken, getCourseById)
router.put('/:id', verifyToken, updateCourse)
router.delete('/:id', verifyToken, deleteCourse)

export default router
