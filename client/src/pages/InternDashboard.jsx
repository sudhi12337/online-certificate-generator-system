import { useState, useEffect } from 'react'
import InternLayout from '../components/InternLayout'
import API from '../utils/api'

function InternDashboard() {
  const [internData, setInternData] = useState(null)

  useEffect(() => {
    fetchInternData()
  }, [])

  const fetchInternData = async () => {
    try {
      const internId = localStorage.getItem('internId')
      const { data } = await API.get(`/intern/${internId}`)
      setInternData(data)
    } catch (err) {
      console.error(err)
    }
  }

  if (!internData) return <InternLayout><div>Loading...</div></InternLayout>

  return (
    <InternLayout>
      <h1 className="text-3xl font-bold mb-8">Welcome, {internData.name}!</h1>
      <div className="bg-white p-8 rounded-lg shadow-md">
        <h2 className="text-xl font-semibold mb-4">Your Profile</h2>
        <div className="space-y-3">
          <p><span className="font-semibold">Name:</span> {internData.name}</p>
          <p><span className="font-semibold">Email:</span> {internData.email}</p>
          <p><span className="font-semibold">Domain:</span> {internData.domain}</p>
          <p><span className="font-semibold">Duration:</span> {internData.duration}</p>
        </div>
      </div>
    </InternLayout>
  )
}

export default InternDashboard
