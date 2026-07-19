import React from 'react'

class ProductionErrorBoundary extends React.Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('Unhandled rendering error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className='min-h-screen flex items-center justify-center bg-slate-950 text-slate-100 p-6'>
          <div className='max-w-2xl w-full rounded-3xl bg-slate-900/90 border border-slate-700 p-10 shadow-2xl'>
            <h1 className='text-3xl font-semibold mb-4'>Something went wrong</h1>
            <p className='text-slate-300 mb-6'>We hit an unexpected error while loading the app. Please refresh the page or try again later.</p>
            <button
              className='inline-flex items-center justify-center rounded-2xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white transition duration-150 hover:bg-pink-400'
              onClick={() => window.location.reload()}
            >
              Reload page
            </button>
          </div>
        </main>
      )
    }

    return this.props.children
  }
}

export default ProductionErrorBoundary
