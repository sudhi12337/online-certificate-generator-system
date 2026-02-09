import express from 'express'
import { 
  createCourseCertificate, 
  getAllCourseCertificates, 
  getCourseCertificateById, 
  verifyCourseCertificate 
} from '../controllers/courseCertificateController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/create', verifyToken, createCourseCertificate)
router.get('/all', verifyToken, getAllCourseCertificates)
router.get('/:id', verifyToken, getCourseCertificateById)
router.get('/verify/:certId', verifyCourseCertificate)

export default router
