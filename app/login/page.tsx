"use client"
import React, { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'

function LogInPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const router = useRouter()
    console.log("email : ", email)
    console.log("password : ", password)
    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        try {
            const res = await signIn("credentials", {
                email,
                password,
                redirect: false,
            })

            console.log("res : ", res)

            const resUrl = res?.url
            if (res?.error) {
                console.error("result error : ", res.error)
            }
            else {
                console.log("Login successful", resUrl);
                router.push("/")
            }

        } catch (error) {
            console.error("Error during login:", error);
            setError(error instanceof Error ? error.message : String(error));
        }
    }



    return (
        <div>
            <h1>Log In</h1>
            <form onSubmit={handleSubmit} autoComplete='off'>
                <div>
                    <label htmlFor="Email">Email:</label>
                    <input
                        type="email"
                        id="Email"
                        autoComplete='off'
                        placeholder='Enter your email'
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div>
                    <label htmlFor="Password">Password:</label>
                    <input
                        type="password"
                        id="Password"
                        autoComplete='off'
                        placeholder='Enter your password'
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit">Log In</button>
            </form>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <div>
                <p>Forgot your password? <a href="/forgot-password">Reset it here</a></p>
                <p>Don't have an account? <a href="/register">Register here</a></p>
            </div>
        </div>
    )
}

export default LogInPage

{/* <button onClick={() => signIn("google")}>Sign in with Google</button> */ } //frontend me ye and backend me bas GoogleProvider add kar hoga google ka inside providers in authOptions
