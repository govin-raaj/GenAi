import React from 'react'

const Loader = ({ label = 'Loading...' }) => (
  <main className='min-h-screen flex items-center justify-center p-6 text-center'>
    <div className='flex flex-col items-center gap-4'>
      <div className='h-14 w-14 rounded-full border-4 border-white/20 border-t-pink-500 animate-spin' />
      <p className='text-sm text-slate-100'>{label}</p>
    </div>
  </main>
)

export default Loader
