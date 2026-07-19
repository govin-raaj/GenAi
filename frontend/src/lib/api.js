import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  withCredentials: true,
  timeout: 15000,
})

const getErrorMessage = (error) => {
  if (!error) return 'An unknown error occurred.'
  if (error.response?.data?.message) return error.response.data.message
  if (error.response?.data?.error) return error.response.data.error
  if (error.response?.status === 401) return 'Unauthorized. Please log in again.'
  if (error.response?.status === 403) return 'You do not have permission to perform this action.'
  if (error.response?.status >= 500) return 'Server error. Please try again later.'
  if (error.message) return error.message
  return 'An error occurred. Please try again.'
}

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message = getErrorMessage(error)
    const apiError = new Error(message)
    apiError.status = error?.response?.status
    apiError.original = error
    return Promise.reject(apiError)
  }
)

export { api, getErrorMessage }
