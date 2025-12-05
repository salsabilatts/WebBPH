import { NextResponse } from "next/server";

export function middleware(request: any) {
    const token = request.cookies.get("token")?.value;

    const protectedRoutes = [
        "/patients",
        "/bookings",
        "/profile",
        "/services", // booking flow but not service listing
    ];

    const isProtected = protectedRoutes.some((path) =>
        request.nextUrl.pathname.startsWith(path)
    );

    if (isProtected && !token) {
        return NextResponse.redirect(new URL("/login", request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/patients/:path*",
        "/bookings/:path*",
        "/profile/:path*",
        "/services/:path*/booking/:path*",
    ],
};
