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
export default PricingCard