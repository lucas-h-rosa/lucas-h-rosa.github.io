import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto grid max-w-xl place-items-center px-5 py-32 text-center">
      <p className="font-mono text-sm text-accent">erro 404</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Página não encontrada</h1>
      <p className="mt-3 text-muted">Esse endereço não existe ou foi movido. Até o melhor robô se perde às vezes.</p>
      <Link
        href="/"
        className="mt-8 inline-flex h-11 items-center rounded-xl bg-accent px-5 font-medium text-bg transition hover:brightness-110"
      >
        Voltar ao início
      </Link>
    </section>
  );
}
