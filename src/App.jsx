import plans from './plans'
import PricingCard from './PricingCard'


function App() {
  return (
    <div className="min-h-screen bg-white">
      <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <a className="text-xl text-slate-800 no-underline" href="#pricing">Company name</a>
        <nav aria-label="Main navigation" className="flex items-center gap-5 text-base text-slate-600">
          <a className="underline underline-offset-2 hover:text-slate-950" href="#features">Features</a>
          <a className="underline underline-offset-2 hover:text-slate-950" href="#enterprise">Enterprise</a>
          <a className="underline underline-offset-2 hover:text-slate-950" href="#support">Support</a>
          <a className="underline underline-offset-2 hover:text-slate-950" href="#pricing">Pricing</a>
        </nav>
      </header>

      <main id="pricing" className="mx-auto w-full max-w-7xl px-6 pb-14 pt-14 md:px-10 md:pt-16">
        <section className="mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-medium tracking-tight text-slate-800 md:text-[2.6rem]">Pricing</h1>
          <p className="mx-auto mt-3 max-w-3xl text-lg leading-8 text-slate-500">
            Quickly build an effective pricing table for your potential customers with this Bootstrap example. It&apos;s built with default Bootstrap components and utilities with little customization.
          </p>
        </section>

        <section aria-label="Pricing plans" className="mx-auto mt-8 grid max-w-6xl gap-6 md:grid-cols-3">
          {plans.map((plan) => <PricingCard key={plan.name} plan={plan} />)}
        </section>
      </main>

      <span id="features" className="sr-only">Features</span>
      <span id="enterprise" className="sr-only">Enterprise</span>
      <span id="support" className="sr-only">Support</span>
    </div>
  )
}

export default App
