// middleware.ts
import { clerkMiddleware } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export default clerkMiddleware((auth, req) => {
  console.log("MIDDLEWARE HIT:", req.url);

  try {
    auth.protect();
  } catch (err: any) {
    if (err && err.digest === "NEXT_REDIRECT") {
      // 👇 Manually redirect unauthenticated users
      return NextResponse.redirect(new URL("/sign-in", req.url));
    }
    throw err; // rethrow if it's a different error
  }
});

export const config = {
  matcher: ["/((?!_next|.*\\..*).*)"], // protect all non-static routes
};
