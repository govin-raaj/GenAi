import { useContext, useEffect } from "react";
import { AuthContext } from "../auth.context";
import { useError } from "../error.context";
import { login, register, logout, getMe } from "../services/authapi";

export const useAuth = () => {
    const context = useContext(AuthContext)
    const { showError, clearError } = useError()
    const { user, setUser, loading, setLoading } = context

    const handleLogin = async ({ email, password }) => {
        setLoading(true)
        clearError()
        try {
            const data = await login({ email, password })
            setUser(data.user)
            showError('Login successful!', 'success', 3000)
        } catch (err) {
            showError(err.message || 'Login failed', 'error')
            console.error('Login error:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleRegister = async ({ username, email, password }) => {
        setLoading(true)
        clearError()
        try {
            const data = await register({ username, email, password })
            setUser(data.user)
            showError('Registration successful!', 'success', 3000)
        } catch (err) {
            showError(err.message || 'Registration failed', 'error')
            console.error('Register error:', err)
        } finally {
            setLoading(false)
        }
    }

    const handleLogout = async () => {
        setLoading(true)
        clearError()
        try {
            await logout()
            setUser(null)
            showError('Logged out successfully', 'success', 3000)
        } catch (err) {
            showError(err.message || 'Logout failed', 'error')
            console.error('Logout error:', err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const getAndSetUser = async () => {
            try {
                const data = await getMe()
                setUser(data.user)
            } catch (err) {
                // Silent fail on initial load
                console.error('GetMe error:', err)
            } finally {
                setLoading(false)
            }
        }

        getAndSetUser()
    }, [])

    return { user, loading, handleRegister, handleLogin, handleLogout }
}