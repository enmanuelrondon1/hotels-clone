//app/not-found.tsx
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#00114a] px-4 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#d32f2f] text-2xl font-black text-white">
        H
      </span>

      <h1 className="mt-6 text-3xl font-bold text-white">
        Esta página no existe
      </h1>
      <p className="mt-2 max-w-sm text-sm text-white/70">
        Puede que el enlace esté roto o que la propiedad ya no esté
        disponible.
      </p>

      <Link
        href="/"
        className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-[#00114a] hover:opacity-90"
      >
        Volver al inicio
      </Link>
    </div>
  );
}