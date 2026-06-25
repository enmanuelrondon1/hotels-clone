//lib/auth.config.ts
import type { NextAuthConfig } from "next-auth";

// Rutas que requieren sesión iniciada
const PROTECTED_PATHS = ["/bookings", "/profile"];

// Rutas a las que un usuario YA logueado no debería volver a entrar
const AUTH_PATHS = ["/login", "/register"];

export const authConfig = {
  providers: [], // los providers reales viven en lib/auth.ts (necesitan Node runtime)
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request }) {
      const isLoggedIn = !!auth?.user;
      const { pathname } = request.nextUrl;

      const isProtected = PROTECTED_PATHS.some((path) =>
        pathname.startsWith(path)
      );
      const isAuthPage = AUTH_PATHS.some((path) => pathname.startsWith(path));

      if (isProtected && !isLoggedIn) {
        return false; // NextAuth redirige automáticamente a pages.signIn
      }

      if (isAuthPage && isLoggedIn) {
        return Response.redirect(new URL("/", request.nextUrl));
      }

      return true;
    },
  },
} satisfies NextAuthConfig;