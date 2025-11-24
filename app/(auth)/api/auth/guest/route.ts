import { NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { signIn } from "@/app/(auth)/auth";
import { isDevelopmentEnvironment } from "@/lib/constants";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const redirectUrl = searchParams.get("redirectUrl") || "/";

  const token = await getToken({
    req: request,
    secret: process.env.AUTH_SECRET,
    secureCookie: !isDevelopmentEnvironment,
  });

  if (token) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  try {
    await signIn("guest", { redirect: false });
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  } catch (error) {
    // If signIn throws a redirect error (which it shouldn't with redirect: false, but just in case)
    // or any other error, we should handle it.
    // However, signIn with redirect: false might not throw for credentials.
    console.error("Guest login error:", error);
    return NextResponse.redirect(
      new URL("/login?error=GuestLoginFailed", request.url)
    );
  }
}
