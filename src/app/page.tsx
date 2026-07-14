export default function Home() {
  return (
    <main className="min-h-[100dvh] bg-white px-4 py-12 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      <div className="w-full max-w-2xl space-y-10 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl font-semibold tracking-tight text-black sm:text-6xl">
            Cartova Storefront
          </h1>
          <p className="mx-auto max-w-lg text-lg leading-relaxed text-black/70">
            A premium multi-store experience. Provide a store ID in the route to
            browse products and categories.
          </p>
        </div>

        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://cartova.dev"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full bg-black px-8 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
          >
            Go to Cartova
          </a>
          <a
            href="https://api.cartova.dev/docs"
            className="inline-flex h-12 w-full sm:w-auto items-center justify-center rounded-full border border-black/15 bg-transparent px-8 text-sm font-semibold text-black transition hover:bg-black/5"
          >
            View API Docs
          </a>
        </div>
      </div>
    </main>
  );
}
