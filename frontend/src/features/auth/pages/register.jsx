import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import Loader from '../../../components/Loader'
import {
    formContainerStyle,
    formHeadingStyle,
    inputGroupStyle,
    labelStyle,
    inputStyle,
} from '../../../styles/authStyles'

const Register = () => {

    const navigate = useNavigate()
    const [ username, setUsername ] = useState("")
    const [ email, setEmail ] = useState("")
    const [ password, setPassword ] = useState("")
    const [ localError, setLocalError ] = useState("")

    const {loading,handleRegister} = useAuth()
    
    const handleSubmit = async (e) => {
        e.preventDefault()
        setLocalError("")

        if (!username.trim()) {
            setLocalError("Username is required")
            return
        }
        if (!email.trim()) {
            setLocalError("Email is required")
            return
        }
        if (!password.trim()) {
            setLocalError("Password is required")
            return
        }
        if (password.length < 6) {
            setLocalError("Password must be at least 6 characters")
            return
        }

        try {
            await handleRegister({username,email,password})
            navigate("/")
        } catch (err) {
            setLocalError(err.message || "Registration failed")
        }
    }

    if(loading){
        return <Loader label='Creating your account...' />
    }

    return (
        <main className='min-h-screen flex items-center justify-center bg-[#0d1117] px-4 py-10'>
            <div className={formContainerStyle}>
                <h1 className={formHeadingStyle}>Register</h1>
                {localError && (
                    <div className='mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20'>
                        <p className='text-sm text-rose-300'>{localError}</p>
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className={inputGroupStyle}>
                        <label className={labelStyle} htmlFor='username'>Username</label>
                        <input
                            onChange={(e) => { setUsername(e.target.value); setLocalError("") }}
                            type='text' id='username' name='username' placeholder='Enter username'
                            className={inputStyle}
                            disabled={loading}
                        />
                    </div>
                    <div className={inputGroupStyle}>
                        <label className={labelStyle} htmlFor='email'>Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value); setLocalError("") }}
                            type='email' id='email' name='email' placeholder='Enter email address'
                            className={inputStyle}
                            disabled={loading}
                        />
                    </div>
                    <div className={inputGroupStyle}>
                        <label className={labelStyle} htmlFor='password'>Password</label>
                        <input
                            onChange={(e) => { setPassword(e.target.value); setLocalError("") }}
                            type='password' id='password' name='password' placeholder='Enter password'
                            className={inputStyle}
                            disabled={loading}
                        />
                    </div>
                    <button disabled={loading} className='inline-flex w-full items-center justify-center rounded-2xl bg-pink-500 px-5 py-3 text-sm font-semibold text-white transition duration-150 hover:bg-pink-400 disabled:opacity-50 disabled:cursor-not-allowed'>Register</button>
                </form>
                <p className='mt-6 text-sm text-slate-400'>Already have an account? <Link className='text-pink-400 hover:text-pink-300' to={'/login'}>Login</Link></p>
            </div>
        </main>
    )
}

export default Register
