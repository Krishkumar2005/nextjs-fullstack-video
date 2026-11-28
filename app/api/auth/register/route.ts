import { connectToDatabase } from "@/lib/db";
import User from "@/models/User";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
    try {

        const { email, password } = await request.json()

        console.log("email : password = ", email , password)

        if (!email || !password) {
            return NextResponse.json(
                { error: "Email and password are required" },
                { status: 400 }
            )
        }

        await connectToDatabase()

        const existingUser = await User.findOne({ email })

        if (existingUser) {
            return NextResponse.json(
                { error: "User already registered" },
                { status: 400 }
            )
        }
        

        const hashedPassword = await bcrypt.hash(password, 10);

        console.log("hashedPassword",hashedPassword)
        const newUser = await User.create({
            email,
            password: hashedPassword
        })
        

        console.log("new User : ", newUser)

        return NextResponse.json(
            { message: "User Registered Successfully", newUser: newUser },
            { status: 200 }
        )

    } catch (error) {
        console.error("register err", error)

        return NextResponse.json(
            { error: "Failed to register user" },
            { status: 500 }
        )
    }
}