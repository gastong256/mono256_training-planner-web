import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6">
      <div className="max-w-lg rounded-3xl border border-black/8 bg-white/80 p-10 text-center shadow-[var(--shadow-soft)]">
        <p className="text-sm font-semibold tracking-[0.24em] text-[var(--accent)] uppercase">
          404
        </p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight">
          La ruta no existe.
        </h1>
        <p className="mt-4 text-[var(--muted)]">
          Cuando empieces a definir modulos y vistas, este espacio va a crecer
          con una navegacion real.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-semibold text-white transition hover:opacity-90"
        >
          Volver al inicio
        </Link>
      </div>
    </main>
  );
}
