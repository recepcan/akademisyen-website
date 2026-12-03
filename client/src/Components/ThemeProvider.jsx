import React from 'react'
import { useSelector } from 'react-redux'

function ThemeProvider({ children }) {
  const { theme } = useSelector(state => state.header)

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-white text-gray-900 transition-colors duration-300 dark:bg-[#030620] dark:text-white font-titillium">
        {children}
      </div>
    </div>
  )
}

export default ThemeProvider