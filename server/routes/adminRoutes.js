import express from 'express'
import { adminLogin, getStats } from '../controllers/adminController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/login', adminLogin)
router.get('/stats', verifyToken, getStats)

export default router
