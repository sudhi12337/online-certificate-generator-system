import { useState, useEffect } from 'react'
import { isDemoMode, enableDemoMode, disableDemoMode } from '../utils/demoMode'

function DemoModeToggle() {
  const [demoEnabled, setDemoEnabled] = useState(false)

  useEffect(() => {
    setDemoEnabled(isDemoMode())
  }, [])

  const toggleDemoMode = () => {
    if (demoEnabled) {
      disableDemoMode()
      setDemoEnabled(false)
      alert('Demo mode disabled. The app will now try to connect to the backend.')
      window.location.reload()
    } else {
      enableDemoMode()
      setDemoEnabled(true)
      alert('Demo mode enabled! You can now test all features with dummy data.')
      window.location.reload()
    }
  }

  return (
    <div className="fixed bottom-4 right-4 z-50">
      <button
        onClick={toggleDemoMode}
        className={`px-4 py-2 rounded-lg shadow-lg font-semibold transition ${
          demoEnabled
            ? 'bg-green-500 text-white hover:bg-green-600'
            : 'bg-gray-700 text-white hover:bg-gray-800'
        }`}
      >
        {demoEnabled ? '🟢 Demo Mode ON' : '⚫ Demo Mode OFF'}
      </button>
    </div>
  )
}

export default DemoModeToggle
