"use client"
import { useRouter } from 'next/navigation'
import React, { useState } from 'react'

function RegisterPage() {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const router = useRouter()

    const handleSubmit = async(e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if(password !== confirmPassword){
            alert("password do not match")
            return "Password sahi se do baar likho nhi to pitai hogi"
        }

        try {

            //ye sab bhi kar sakte hai
            //react-query
            //states - loading, error, debouncing


            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers:{
                    "Content-Type" : "application/json"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            })

            const data = await res.json();

            if(!res.ok){
                throw new Error(data.error || "Registration failed")
            }

            console.log("data", data)

            router.push("/login")
            
        } catch (error) {
            console.error("err in signup", error)
            throw new Error(error instanceof Error ? error.message : String(error))
        }


    }


  return (
    <div>
        <h1>Register</h1>
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="email">Email:</label>
                <input
                    type="email"
                    id="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="password">Password:</label>
                <input
                    type="password"
                    id="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="confirmPassword">Confirm Password:</label>
                <input
                    type="password"
                    id="confirmPassword"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Register</button>
        </form>
        <div>
            <p>Already have an account? <a href="/login">Login here</a></p>
        </div>
    </div>
  )
}

export default RegisterPage