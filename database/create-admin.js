// Script to create admin user with hashed password
import bcrypt from 'bcryptjs'

const createAdminHash = async () => {
  const password = 'admin123'
  const hash = await bcrypt.hash(password, 10)
  
  console.log('=================================')
  console.log('Admin Password Hash Generator')
  console.log('=================================')
  console.log('Password:', password)
  console.log('Hash:', hash)
  console.log('')
  console.log('SQL Query:')
  console.log(`INSERT INTO admins (username, password) VALUES ('admin', '${hash}');`)
  console.log('=================================')
}

createAdminHash()
