import { useState } from 'react'
import { House, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck } from 'lucide-react'

const box = 'mt-2 flex items-center gap-3 rounded-lg border border-line bg-white/70 px-4 focus-within:border-forest focus-within:ring-2 focus-within:ring-forest/20'
const input = 'w-full bg-transparent py-3.5 text-sm outline-none placeholder:text-muted/70'

export default function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)

  function handleSubmit(e) {
    e.preventDefault() // stops the page from reloading
    // add your backend login call here
  }

  return (
    <div className="w-full max-w-[356px]">
      <div className="grid size-12 place-items-center rounded-xl border border-forest/10 bg-forest/10 text-forest">
        <House size={22} strokeWidth={1.5} />
      </div>
      <p className="mt-9 text-[10px] font-semibold tracking-[0.2em] text-muted">YOUR NEXT CHAPTER AWAITS</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight">Welcome Back!</h1>
      <p className="mt-3 text-sm text-muted">Log in to continue your home planning journey.</p>

      <form onSubmit={handleSubmit} className="mt-8">
        <label htmlFor="email" className="text-xs font-medium">Email Address</label>
        <div className={box}>
          <Mail size={16} className="text-muted" />
          <input id="email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className={input} />
        </div>

        <label htmlFor="password" className="mt-5 block text-xs font-medium">Password</label>
        <div className={box}>
          <Lock size={16} className="text-muted" />
          <input id="password" name="password" type={showPassword ? 'text' : 'password'} required autoComplete="current-password" placeholder="Enter your password" className={input} />
          <button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Hide password' : 'Show password'} className="cursor-pointer text-muted">
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        </div>

        <div className="mt-4 flex justify-between text-xs">
          <label className="flex items-center gap-2 text-muted">
            <input type="checkbox" name="remember" className="accent-forest" /> Remember me
          </label>
          <a href="#" className="font-semibold">Forgot Password?</a>
        </div>

        <button className="mt-5 flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-forest py-3.5 text-sm font-semibold text-white shadow-md hover:bg-ink">
          Log In <ArrowRight size={16} />
        </button>
      </form>

      <p className="mt-7 text-center text-sm text-muted">
        Don't have an account? <a href="#" className="ml-1 font-semibold text-ink">Sign Up</a>
      </p>
      <p className="mt-10 flex items-center justify-center gap-2 border-t border-line pt-5 text-[10px] text-muted">
        <ShieldCheck size={14} /> Your vision is personal. Your information stays private.
      </p>
    </div>
  )
}