import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import adminRoutes from './routes/adminRoutes.js'
import internRoutes from './routes/internRoutes.js'
import templateRoutes from './routes/templateRoutes.js'
import certificateRoutes from './routes/certificateRoutes.js'
import courseRoutes from './routes/courseRoutes.js'
import courseCertificateRoutes from './routes/courseCertificateRoutes.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()

app.use(cors())
app.use(express.json())
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

app.use('/api/admin', adminRoutes)
app.use('/api/intern', internRoutes)
app.use('/api/template', templateRoutes)
app.use('/api/certificate', certificateRoutes)
app.use('/api/course', courseRoutes)
app.use('/api/course-certificate', courseCertificateRoutes)

app.get('/', (req, res) => {
  res.json({ message: 'Internship Certificate System API' })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
