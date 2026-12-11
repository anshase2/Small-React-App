const plans = [
  {
    name: 'Free',
    price: '$0',
    details: ['10 users included', '2 GB of storage', 'Email support', 'Help center access'],
    action: 'Sign up for free',
    featured: false,
  },
  {
    name: 'Pro',
    price: '$15',
    details: ['20 users included', '10 GB of storage', 'Priority email support', 'Help center access'],
    action: 'Get started',
    featured: true,
  },
  {
    name: 'Enterprise',
    price: '$29',
    details: ['30 users included', '15 GB of storage', 'Phone and email support', 'Help center access'],
    action: 'Contact us',
    featured: true,
  },
]

function PricingCard({ plan }) {
  return (
    <article className="flex min-h-[325px] flex-col overflow-hidden rounded-md border border-slate-300 bg-white shadow-sm">
      <h2 className="border-b border-slate-300 bg-slate-50 px-4 py-2 text-2xl font-normal text-slate-800">
        {plan.name}
      </h2>
      <div className="flex flex-1 flex-col px-5 pb-4 pt-5 text-center">
        <p className="text-[2.45rem] font-medium leading-none tracking-tight text-slate-800">
          {plan.price} <span className="text-3xl font-normal text-slate-600">/ mo</span>
        </p>
        <ul className="mt-6 space-y-1 text-base leading-5 text-slate-600">
          {plan.details.map((detail) => <li key={detail}>{detail}</li>)}
        </ul>
        <button
          type="button"
          className={`mt-auto w-full rounded-md border px-4 py-2 text-xl transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${plan.featured ? 'border-blue-600 bg-blue-600 text-white hover:bg-blue-700' : 'border-blue-500 bg-white text-blue-600 hover:bg-blue-50'}`}
        >
          {plan.action}
        </button>
      </div>
    </article>
  )
}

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
