import React,{useState} from 'react'
import { useNavigate, Link } from 'react-router'
import { useAuth } from '../hooks/useAuth'
import Loader from '../../../components/Loader'
import {
    authStyles,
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
            <div className={authStyles.formContainerStyle}>
                <h1 className={authStyles.formHeadingStyle}>Register</h1>
                {localError && (
                    <div role='alert' className='mb-4 p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-start gap-2'>
                        <svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2' strokeLinecap='round' strokeLinejoin='round' className='text-rose-400 shrink-0 mt-0.5'><circle cx='12' cy='12' r='10' /><line x1='12' y1='8' x2='12' y2='12' /><line x1='12' y1='16' x2='12.01' y2='16' /></svg>
                        <p className='text-sm text-rose-300'>{localError}</p>
                    </div>
                )}
                <form onSubmit={handleSubmit}>
                    <div className={authStyles.inputGroupStyle}>
                        <label className={authStyles.labelStyle} htmlFor='username'>Username</label>
                        <input
                            onChange={(e) => { setUsername(e.target.value); setLocalError("") }}
                            type='text' id='username' name='username' placeholder='Enter username'
                            className={authStyles.inputStyle}
                            disabled={loading}
                        />
                    </div>
                    <div className={authStyles.inputGroupStyle}>
                        <label className={authStyles.labelStyle} htmlFor='email'>Email</label>
                        <input
                            onChange={(e) => { setEmail(e.target.value); setLocalError("") }}
                            type='email' id='email' name='email' placeholder='Enter email address'
                            className={authStyles.inputStyle}
                            disabled={loading}
                        />
                    </div>
                    <div className={authStyles.inputGroupStyle}>
                        <label className={authStyles.labelStyle} htmlFor='password'>Password</label>
                        <input
                            onChange={(e) => { setPassword(e.target.value); setLocalError("") }}
                            type='password' id='password' name='password' placeholder='Enter password'
                            className={authStyles.inputStyle}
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
