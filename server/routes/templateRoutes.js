import express from 'express'
import multer from 'multer'
import { uploadTemplate, getAllTemplates } from '../controllers/templateController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/templates/')
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname)
  }
})

const upload = multer({ storage })

router.post('/upload', verifyToken, upload.single('template'), uploadTemplate)
router.get('/all', verifyToken, getAllTemplates)

export default router
