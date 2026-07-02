import { NextRequest, NextResponse } from "next/server";

export async function POST() {
    const response = NextResponse.json({ success: true, message: "Logged out" });

    response.cookies.set("virgo_token", "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 0, // immediately expires the cookie
        path: "/",
    });

    return response;
}