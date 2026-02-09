import express from 'express'
import { createCertificate, getCertificateById, getCertificateByInternId, verifyCertificate, getAllCertificates } from '../controllers/certificateController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/create', verifyToken, createCertificate)
router.get('/all', verifyToken, getAllCertificates)
router.get('/verify/:certId', verifyCertificate)
router.get('/intern/:internId', verifyToken, getCertificateByInternId)
router.get('/:id', verifyToken, getCertificateById)

export default router
