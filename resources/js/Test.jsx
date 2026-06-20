export default function Test() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/hero.jpg"
          alt=""
          className="h-full w-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6">
        <div className="max-w-4xl">
          <span className="mb-4 inline-block border border-yellow-500/30 px-4 py-2 text-sm uppercase tracking-[4px] text-yellow-400">
            Private Equity
          </span>

          <h1 className="text-5xl font-bold leading-tight text-white md:text-7xl">
            Investing In
            <span className="block text-yellow-400">
              Exceptional Businesses
            </span>
          </h1>

          <p className="mt-8 max-w-2xl text-lg text-slate-300">
            We partner with visionary founders and management teams to
            accelerate growth and create long-term value.
          </p>

          <div className="mt-10 flex gap-4">
            <button className="rounded bg-yellow-500 px-8 py-4 font-semibold text-black transition hover:bg-yellow-400">
              Explore Portfolio
            </button>

            <button className="rounded border border-white/20 px-8 py-4 text-white transition hover:bg-white/10">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}