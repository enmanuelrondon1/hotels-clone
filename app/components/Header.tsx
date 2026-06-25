//app/components/Header.tsx
"use client";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";

export default function Header() {
  const { data: session, status } = useSession();

  return (
    <header className="bg-[#00114a] text-white">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between px-4 text-sm">
        <div className="flex items-center gap-1 font-bold text-lg">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#d32f2f] font-black">
            H
          </span>
          Hotels.com
        </div>

        <nav className="hidden items-center gap-6 md:flex">
          <span className="cursor-pointer hover:underline">
            Planes de viaje ▾
          </span>
          <span className="cursor-pointer hover:underline">Abrir app ⤓</span>
          <span className="cursor-pointer hover:underline">USD 🇺🇸</span>
          <span className="cursor-pointer hover:underline">
            Anunciar una propiedad
          </span>
          <span className="cursor-pointer hover:underline">
            Atención al cliente
          </span>
          <Link href="/bookings" className="cursor-pointer hover:underline">
            Mis viajes
          </Link>
          <span className="cursor-pointer text-lg">🌐</span>
          <span className="cursor-pointer text-lg">♡</span>

          {status === "loading" ? (
            <div className="h-8 w-24 animate-pulse rounded-full bg-white/10" />
          ) : session?.user ? (
            <div className="flex items-center gap-2">
              <div className="flex max-w-[160px] items-center gap-1 rounded-full border border-white/30 py-1 pl-1 pr-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/20 text-xs">
                  👤
                </span>
                <span className="truncate">
                  {session.user.name?.split(" ")[0]}
                </span>
              </div>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="shrink-0 rounded-full border border-white/30 px-3 py-1 hover:bg-white/10"
              >
                Salir
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-white px-4 py-1.5 font-semibold text-[#00114a]"
            >
              Iniciar sesión
            </Link>
          )}
        </nav>

        {/* Acceso de sesión en mobile, visible cuando el nav completo se oculta */}
        <div className="flex items-center md:hidden">
          {status === "loading" ? (
            <div className="h-8 w-20 animate-pulse rounded-full bg-white/10" />
          ) : session?.user ? (
            <div className="flex items-center gap-2">
              <span className="max-w-[80px] truncate text-xs">
                {session.user.name?.split(" ")[0]}
              </span>
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="rounded-full border border-white/30 px-3 py-1 text-xs hover:bg-white/10"
              >
                Salir
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-[#00114a]"
            >
              Iniciar sesión
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}