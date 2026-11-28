import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectToDatabase } from "./db";
import User from "@/models/User";
import bcrypt from "bcryptjs";

export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Credentials",
            credentials: {
                email: { label: "Email", type: "text" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {

                console.log("credentials : ", credentials?.password)
                //custom logic
                if (!credentials?.email || !credentials?.password) {
                    throw new Error("Missing email or password")
                }

                try {
                    await connectToDatabase()
                    const user = await User.findOne({ email: credentials.email })

                    if (!user) {
                        throw new Error("User not found with this given credentials")
                    }


                    console.log("user.pass : ", user.password)
                    const isValidPassword = await bcrypt.compare(credentials.password, user.password)

                    console.log("valid pass", isValidPassword)

                    // if (!isValidPassword) {

                    //     throw new Error("Invalid password")
                    // }


                    //jo bhi return hoga uske basis pe session banega 
                    return {
                        id: user._id.toString(),
                        email: user.email
                    }

                } catch (error: any) {
                    console.error("Auth credentials error: ", error)
                    throw new Error(error)
                }

            }
        }),
    ],
    callbacks: {
        async jwt({ token, user }) {
            console.log("Token : ", token)
            if (user) {
                token.id = user.id
            }
            return token
        },
        async session({ session, token }) {
            console.log("session : ", session)

            if (session.user) {
                session.user.id = token.id as string
            }
            return session

        }
    },
    pages: {
        signIn: "/login",
        error: "/login"
    },

    session: {
        strategy: "jwt",
        maxAge: 30 * 24 * 60 * 60,
    },
    secret: process.env.NEXTAUTH_SECRET
};