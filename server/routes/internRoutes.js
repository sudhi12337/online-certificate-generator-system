import express from 'express'
import { addIntern, getAllInterns, getInternById, updateIntern, deleteIntern, internLogin } from '../controllers/internController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/login', internLogin)
router.post('/add', verifyToken, addIntern)
router.get('/all', verifyToken, getAllInterns)
router.get('/:id', verifyToken, getInternById)
router.put('/:id', verifyToken, updateIntern)
router.delete('/:id', verifyToken, deleteIntern)

export default router
