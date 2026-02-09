import PDFDocument from 'pdfkit'
import fs from 'fs'
import path from 'path'
import QRCode from 'qrcode'

// Helper function to draw decorative corner
const drawDecorativeCorner = (doc, x, y, size, rotation = 0) => {
  doc.save()
  doc.translate(x, y)
  doc.rotate(rotation)
  
  // Ornamental corner design
  doc.lineWidth(2)
  doc.strokeColor('#D4AF37')
  doc.moveTo(0, 0).lineTo(size, 0).stroke()
  doc.moveTo(0, 0).lineTo(0, size).stroke()
  
  doc.lineWidth(1)
  doc.moveTo(5, 5).lineTo(size - 5, 5).stroke()
  doc.moveTo(5, 5).lineTo(5, size - 5).stroke()
  
  // Small decorative circles
  doc.circle(size * 0.3, size * 0.3, 3).fill('#D4AF37')
  
  doc.restore()
}

// Helper function to draw elegant border
const drawElegantBorder = (doc) => {
  // Outer gold border
  doc.lineWidth(3)
  doc.strokeColor('#D4AF37')
  doc.rect(30, 30, 782, 535).stroke()
  
  // Inner navy border
  doc.lineWidth(1.5)
  doc.strokeColor('#1e3a8a')
  doc.rect(40, 40, 762, 515).stroke()
  
  // Decorative line
  doc.lineWidth(0.5)
  doc.strokeColor('#D4AF37')
  doc.rect(45, 45, 752, 505).stroke()
  
  // Draw decorative corners
  drawDecorativeCorner(doc, 50, 50, 40, 0)
  drawDecorativeCorner(doc, 792, 50, 40, 90)
  drawDecorativeCorner(doc, 792, 545, 40, 180)
  drawDecorativeCorner(doc, 50, 545, 40, 270)
}

// Helper function to draw signature line
const drawSignatureLine = (doc, x, y, name, designation) => {
  doc.moveTo(x, y).lineTo(x + 120, y).stroke()
  doc.fontSize(10).fillColor('#000000').font('Helvetica-Bold')
     .text(name, x, y + 5, { width: 120, align: 'center' })
  doc.fontSize(8).fillColor('#666666').font('Helvetica')
     .text(designation, x, y + 20, { width: 120, align: 'center' })
}

export const generateCertificatePDF = async ({ internName, domain, duration, certId, issueDate, templateUrl }) => {
  return new Promise(async (resolve, reject) => {
    try {
      const fileName = `${certId}.pdf`
      const filePath = path.join('uploads', 'certificates', fileName)
      
      if (!fs.existsSync('uploads/certificates')) {
        fs.mkdirSync('uploads/certificates', { recursive: true })
      }

      // Generate QR code as buffer for better quality
      const verificationUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify/${certId}`
      const qrCodeBuffer = await QRCode.toBuffer(verificationUrl, {
        width: 120,
        margin: 1,
        color: {
          dark: '#1e3a8a',
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'H'
      })

      const doc = new PDFDocument({ 
        size: 'A4', 
        layout: 'landscape',
        margins: { top: 30, bottom: 30, left: 30, right: 30 }
      })
      const stream = fs.createWriteStream(filePath)
      
      doc.pipe(stream)

      // Premium gradient background
      if (templateUrl && fs.existsSync('.' + templateUrl)) {
        doc.image('.' + templateUrl, 0, 0, { width: 842, height: 595 })
      } else {
        // Elegant cream background with subtle pattern
        doc.rect(0, 0, 842, 595).fill('#FEFDFB')
        
        // Subtle background pattern
        doc.opacity(0.03)
        for (let i = 0; i < 842; i += 40) {
          for (let j = 0; j < 595; j += 40) {
            doc.circle(i, j, 2).fill('#1e3a8a')
          }
        }
        doc.opacity(1)
      }

      // Draw elegant borders
      drawElegantBorder(doc)

      // Header section with gold accent
      doc.rect(100, 80, 642, 3).fill('#D4AF37')
      
      // Certificate title
      doc.fontSize(48).fillColor('#1e3a8a').font('Helvetica-Bold')
         .text('CERTIFICATE', 0, 100, { align: 'center', characterSpacing: 3 })
      
      doc.fontSize(20).fillColor('#D4AF37').font('Helvetica-Bold')
         .text('OF INTERNSHIP COMPLETION', 0, 155, { align: 'center', characterSpacing: 2 })
      
      // Decorative divider
      doc.rect(300, 185, 242, 1).fill('#D4AF37')
      
      // Main content
      doc.fontSize(14).fillColor('#333333').font('Helvetica-Oblique')
         .text('This is to proudly certify that', 0, 210, { align: 'center' })

      // Intern name with underline
      doc.fontSize(36).fillColor('#1e3a8a').font('Helvetica-Bold')
         .text(internName, 0, 240, { align: 'center' })
      
      doc.moveTo(250, 280).lineTo(592, 280).lineWidth(1.5).strokeColor('#D4AF37').stroke()

      doc.fontSize(14).fillColor('#333333').font('Helvetica')
         .text('has successfully completed the internship program in', 0, 295, { align: 'center' })

      // Domain with highlight box
      doc.roundedRect(300, 320, 242, 40, 5).fillAndStroke('#1e3a8a', '#D4AF37')
      doc.fontSize(22).fillColor('#FFFFFF').font('Helvetica-Bold')
         .text(domain, 0, 330, { align: 'center' })

      // Duration
      doc.fontSize(14).fillColor('#333333').font('Helvetica-Bold')
         .text(`Duration: ${duration}`, 0, 380, { align: 'center' })

      // Information box
      doc.roundedRect(280, 415, 282, 50, 5).lineWidth(1).strokeColor('#D4AF37').stroke()
      
      doc.fontSize(10).fillColor('#666666').font('Helvetica')
         .text(`Certificate ID: ${certId}`, 0, 425, { align: 'center' })
      doc.fontSize(10).fillColor('#666666')
         .text(`Issue Date: ${issueDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 0, 445, { align: 'center' })

      // Signature section
      doc.lineWidth(0.5).strokeColor('#D4AF37')
      drawSignatureLine(doc, 150, 510, 'Trainer Name', 'Technical Trainer')
      drawSignatureLine(doc, 361, 510, 'HOD Name', 'Head of Department')
      drawSignatureLine(doc, 572, 510, 'Director Name', 'Director')

      // QR Code with frame
      doc.roundedRect(60, 460, 130, 130, 5).lineWidth(2).strokeColor('#D4AF37').stroke()
      doc.image(qrCodeBuffer, 65, 465, { width: 120, height: 120 })
      doc.fontSize(8).fillColor('#1e3a8a').font('Helvetica-Bold')
         .text('SCAN TO VERIFY', 65, 590, { width: 120, align: 'center' })

      // Footer
      doc.fontSize(8).fillColor('#999999').font('Helvetica-Oblique')
         .text('This certificate is digitally verifiable and authenticated', 0, 575, { align: 'center' })

      doc.end()

      stream.on('finish', () => {
        resolve('/uploads/certificates/' + fileName)
      })

      stream.on('error', reject)
    } catch (err) {
      reject(err)
    }
  })
}

export const generateCourseCertificatePDF = async ({ studentName, courseName, duration, trainerName, certId, issueDate, templateUrl }) => {
  return new Promise(async (resolve, reject) => {
    try {
      const fileName = `${certId}.pdf`
      const filePath = path.join('uploads', 'certificates', fileName)
      
      if (!fs.existsSync('uploads/certificates')) {
        fs.mkdirSync('uploads/certificates', { recursive: true })
      }

      // Generate QR code as buffer for better quality
      const verificationUrl = `${process.env.CLIENT_URL || 'http://localhost:5173'}/verify/${certId}`
      const qrCodeBuffer = await QRCode.toBuffer(verificationUrl, {
        width: 120,
        margin: 1,
        color: {
          dark: '#8b4513',
          light: '#FFFFFF'
        },
        errorCorrectionLevel: 'H'
      })

      const doc = new PDFDocument({ 
        size: 'A4', 
        layout: 'landscape',
        margins: { top: 30, bottom: 30, left: 30, right: 30 }
      })
      const stream = fs.createWriteStream(filePath)
      
      doc.pipe(stream)

      // Premium gradient background
      if (templateUrl && fs.existsSync('.' + templateUrl)) {
        doc.image('.' + templateUrl, 0, 0, { width: 842, height: 595 })
      } else {
        // Elegant ivory background with subtle pattern
        doc.rect(0, 0, 842, 595).fill('#FFFEF7')
        
        // Subtle background pattern
        doc.opacity(0.03)
        for (let i = 0; i < 842; i += 40) {
          for (let j = 0; j < 595; j += 40) {
            doc.circle(i, j, 2).fill('#8b4513')
          }
        }
        doc.opacity(1)
      }

      // Draw elegant borders with bronze/gold theme
      doc.lineWidth(3)
      doc.strokeColor('#CD7F32')
      doc.rect(30, 30, 782, 535).stroke()
      
      doc.lineWidth(1.5)
      doc.strokeColor('#8b4513')
      doc.rect(40, 40, 762, 515).stroke()
      
      doc.lineWidth(0.5)
      doc.strokeColor('#CD7F32')
      doc.rect(45, 45, 752, 505).stroke()
      
      // Draw decorative corners
      drawDecorativeCorner(doc, 50, 50, 40, 0)
      drawDecorativeCorner(doc, 792, 50, 40, 90)
      drawDecorativeCorner(doc, 792, 545, 40, 180)
      drawDecorativeCorner(doc, 50, 545, 40, 270)

      // Header section with bronze accent
      doc.rect(100, 80, 642, 3).fill('#CD7F32')
      
      // Certificate title
      doc.fontSize(48).fillColor('#8b4513').font('Helvetica-Bold')
         .text('CERTIFICATE', 0, 100, { align: 'center', characterSpacing: 3 })
      
      doc.fontSize(20).fillColor('#CD7F32').font('Helvetica-Bold')
         .text('OF COURSE COMPLETION', 0, 155, { align: 'center', characterSpacing: 2 })
      
      // Decorative divider
      doc.rect(300, 185, 242, 1).fill('#CD7F32')
      
      // Main content
      doc.fontSize(14).fillColor('#333333').font('Helvetica-Oblique')
         .text('This is to proudly certify that', 0, 210, { align: 'center' })

      // Student name with underline
      doc.fontSize(36).fillColor('#8b4513').font('Helvetica-Bold')
         .text(studentName, 0, 240, { align: 'center' })
      
      doc.moveTo(250, 280).lineTo(592, 280).lineWidth(1.5).strokeColor('#CD7F32').stroke()

      doc.fontSize(14).fillColor('#333333').font('Helvetica')
         .text('has successfully completed the course', 0, 295, { align: 'center' })

      // Course name with highlight box
      doc.roundedRect(280, 320, 282, 40, 5).fillAndStroke('#8b4513', '#CD7F32')
      doc.fontSize(20).fillColor('#FFFFFF').font('Helvetica-Bold')
         .text(courseName, 0, 330, { align: 'center' })

      // Duration and Trainer
      doc.fontSize(14).fillColor('#333333').font('Helvetica-Bold')
         .text(`Duration: ${duration}`, 0, 380, { align: 'center' })
      doc.fontSize(12).fillColor('#666666').font('Helvetica')
         .text(`Trainer: ${trainerName}`, 0, 400, { align: 'center' })

      // Information box
      doc.roundedRect(280, 425, 282, 50, 5).lineWidth(1).strokeColor('#CD7F32').stroke()
      
      doc.fontSize(10).fillColor('#666666').font('Helvetica')
         .text(`Certificate ID: ${certId}`, 0, 435, { align: 'center' })
      doc.fontSize(10).fillColor('#666666')
         .text(`Issue Date: ${issueDate.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}`, 0, 455, { align: 'center' })

      // Signature section
      doc.lineWidth(0.5).strokeColor('#CD7F32')
      drawSignatureLine(doc, 150, 510, trainerName, 'Course Trainer')
      drawSignatureLine(doc, 361, 510, 'HOD Name', 'Head of Department')
      drawSignatureLine(doc, 572, 510, 'Director Name', 'Director')

      // QR Code with frame
      doc.roundedRect(60, 460, 130, 130, 5).lineWidth(2).strokeColor('#CD7F32').stroke()
      doc.image(qrCodeBuffer, 65, 465, { width: 120, height: 120 })
      doc.fontSize(8).fillColor('#8b4513').font('Helvetica-Bold')
         .text('SCAN TO VERIFY', 65, 590, { width: 120, align: 'center' })

      // Footer
      doc.fontSize(8).fillColor('#999999').font('Helvetica-Oblique')
         .text('This certificate is digitally verifiable and authenticated', 0, 575, { align: 'center' })

      doc.end()

      stream.on('finish', () => {
        resolve('/uploads/certificates/' + fileName)
      })

      stream.on('error', reject)
    } catch (err) {
      reject(err)
    }
  })
}
