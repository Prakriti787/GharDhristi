import { House, PenTool, ShieldCheck, ArrowUpRight } from 'lucide-react'

const features = [
  { icon: House, text: 'Thoughtful floor plans' },
  { icon: PenTool, text: 'Expert architects' },
  { icon: ShieldCheck, text: 'Built with confidence' },
]

export default function HeroPanel() {
  return (
    <section className="relative hidden overflow-hidden rounded-2xl bg-ink bg-cover bg-center text-white lg:flex lg:flex-col lg:justify-between lg:p-10 bg-[url('/house.jpg')]">
      {/* dark fade so the white text stays readable */}
      <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-black/20" />

      <header className="relative flex items-start justify-between">
        <div className="flex items-center gap-3">
          <House size={34} strokeWidth={1.5} />
          <div>
            <p className="text-2xl leading-none"><b>Ghar</b>Drishti</p>
            <p className="mt-1.5 text-[8px] font-semibold tracking-[0.3em]">IMAGINE. PLAN. BUILD.</p>
          </div>
        </div>
        <span className="rounded-full border border-white/30 px-4 py-2 text-xs">A space to call yours</span>
      </header>

      <div className="relative">
        <p className="flex items-center gap-2 text-[10px] font-semibold tracking-[0.2em]">
          <span className="h-px w-5 bg-white" /> DESIGNED AROUND YOU
        </p>
        <h2 className="mt-5 text-5xl leading-[1.15] tracking-tight">
          Your Dream Home<br />Starts Here<span className="text-sand">.</span>
        </h2>
        <p className="mt-6 max-w-sm text-sm leading-6 text-white/80">
          From the first sketch to the final detail. Plan, visualise, and bring your perfect home to life with GharDrishti.
        </p>

        <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/20 pt-6 text-xs">
          {features.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-2">
              <Icon size={15} className="text-sand" /> {text}
            </li>
          ))}
        </ul>

        <div className="mt-20 flex justify-between gap-4 text-[10px]">
          <p className="font-semibold tracking-[0.15em] text-white/50">GOOD HOMES BEGIN WITH A VISION.</p>
          <p className="flex items-center gap-1">Your future, thoughtfully designed <ArrowUpRight size={12} /></p>
        </div>
      </div>
    </section>
  )
}