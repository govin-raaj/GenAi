import { api, getErrorMessage } from '../../lib/api'

export async function register({ username, email, password }) {
    try {
        if (!username || !email || !password) {
            throw new Error('All fields are required')
        }
        
        const response = await api.post('/api/auth/register', {
            username, email, password
        })

        return response.data

    } catch (err) {
        const message = getErrorMessage(err)
        console.error('Register error:', err)
        throw new Error(message)
    }
}

export async function login({ email, password }) {
    try {
        if (!email || !password) {
            throw new Error('Email and password are required')
        }

        const response = await api.post("/api/auth/login", {
            email, password
        })

        return response.data

    } catch (err) {
        const message = getErrorMessage(err)
        console.error('Login error:', err)
        throw new Error(message)
    }
}

export async function logout() {
    try {
        const response = await api.get("/api/auth/logout")
        return response.data

    } catch (err) {
        const message = getErrorMessage(err)
        console.error('Logout error:', err)
        throw new Error(message)
    }
}

export async function getMe() {
    try {
        const response = await api.get("/api/auth/get-me")
        return response.data

    } catch (err) {
        const message = getErrorMessage(err)
        console.error('GetMe error:', err)
        throw new Error(message)
    }
}