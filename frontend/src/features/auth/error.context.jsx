import React, { createContext, useState } from 'react'

export const ErrorContext = createContext()

export const ErrorProvider = ({ children }) => {
  const [error, setError] = useState(null)

  const showError = (message, type = 'error', duration = 5000) => {
    setError({ message, type, timestamp: Date.now() })
    if (duration > 0) {
      setTimeout(() => setError(null), duration)
    }
  }

  const clearError = () => setError(null)

  return (
    <ErrorContext.Provider value={{ error, showError, clearError }}>
      {children}
    </ErrorContext.Provider>
  )
}

export const useError = () => {
  const context = React.useContext(ErrorContext)
  if (!context) {
    throw new Error('useError must be used within ErrorProvider')
  }
  return context
}
