export const dynamic = "force-dynamic"

import { auth } from "@/src/utils/auth"
import { connectMongoose } from "@/src/utils/mongoose-client"
import mongoose from "mongoose"
import { NextResponse } from "next/server"

export async function GET() {
    await connectMongoose()
    const db = mongoose.connection.db!

    // Remove existing test users
    await db.collection("users").deleteMany({
        email: { $in: ["admin@test.com", "user@test.com"] },
    })

    // Create admin user via better-auth
    await auth.api.signUpEmail({
        body: {
            email: "admin@test.com",
            password: "password123",
            name: "Admin User",
        },
    })

    // Create regular user via better-auth
    await auth.api.signUpEmail({
        body: {
            email: "user@test.com",
            password: "password123",
            name: "Regular User",
        },
    })

    // Promote admin@test.com to administrator role
    await db.collection("users").updateOne(
        { email: "admin@test.com" },
        { $set: { role: "administrator" } }
    )

    return NextResponse.json({
        message: "Test users created",
        users: [
            { email: "admin@test.com", password: "password123", role: "administrator" },
            { email: "user@test.com", password: "password123", role: "user" },
        ],
    })
}
