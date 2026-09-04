import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { env } from "./validators/env.validator";

export async function middleware(request: NextRequest) {
    const { pathname } = request.nextUrl;
    
    // Define your protected route paths
    const isProtectedRoute = pathname.startsWith("/dashboard");
    
    if (isProtectedRoute) {
        // 1. Extract the cookie string from the client request
        const cookieHeader = request.headers.get("cookie") || "";

        try {
            // 2. Query the underlying Better Auth get-session route on your NestJS backend
            const response = await fetch(`${env.API_URL}/api/auth/get-session`, {
                method: "GET",
                headers: {
                    // Forward the cookie header so NestJS can extract the sessionToken
                    "Cookie": cookieHeader, 
                },
                // Prevent Next.js from caching this look-up
                cache: "no-store", 
            });

            const session = await response.json();

            // 3. Reject if no valid active session is found on the NestJS backend
            if (!session || !session.session) {
                return NextResponse.redirect(new URL("/login", request.url));
            }

            // Optional: Forward the user ID or metadata downstream to your page/layout components
            const requestHeaders = new Headers(request.headers);
            requestHeaders.set("x-user-id", session.user.id);
            
            return NextResponse.next({
                request: {
                    headers: requestHeaders,
                },
            });

        } catch (error) {
            console.error("Auth middleware error:", error);
            // Fallback: block route access if the auth backend crashes
            return NextResponse.redirect(new URL("/login", request.url));
        }
    }

    return NextResponse.next();
}

// Optimization: Ensure the middleware runs only on specific routes
export const config = {
    matcher: ["/dashboard/:path*"],
};
