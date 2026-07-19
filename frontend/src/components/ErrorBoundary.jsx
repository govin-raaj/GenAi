import React from 'react'
import { useError } from '../features/auth/error.context'

const ErrorBoundary = () => {
  const { error, clearError } = useError()

  if (!error) return null

  const bgColor = error.type === 'success' ? 'bg-emerald-500/10 border-emerald-500' : 
                  error.type === 'warning' ? 'bg-amber-500/10 border-amber-500' :
                  'bg-rose-500/10 border-rose-500'
  
  const textColor = error.type === 'success' ? 'text-emerald-300' :
                    error.type === 'warning' ? 'text-amber-300' :
                    'text-rose-300'

  return (
    <div
      role='alert'
      aria-live='assertive'
      className={`fixed top-4 right-4 max-w-md p-4 rounded-lg border ${bgColor} shadow-lg z-50 animate-fadeIn`}>
      <div className='flex items-start gap-3'>
        <div className={`flex-1 ${textColor}`}>
          <p className='text-sm font-medium'>{error.message}</p>
        </div>
        <button
          onClick={clearError}
          className={`flex-shrink-0 ${textColor} hover:opacity-75 transition`}
        >
          <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round'><line x1='18' y1='6' x2='6' y2='18' /><line x1='6' y1='6' x2='18' y2='18' /></svg>
        </button>
      </div>
    </div>
  )
}

export default ErrorBoundary
