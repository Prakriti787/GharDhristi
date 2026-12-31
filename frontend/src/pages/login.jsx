import { ArrowUpRight } from 'lucide-react'
import HeroPanel from '../components/auth/Heropanel'
import LoginForm from '../components/auth/loginform'

export default function Login() {
  return (
    <main className="grid min-h-screen bg-cream p-3 font-sans text-ink lg:grid-cols-2">
      <HeroPanel />

      <section className="flex flex-col px-4 py-4 sm:px-10">
        <p className="self-end text-xs text-muted">
          New to GharDrishti?
          <a href="#" className="ml-3 inline-flex items-center gap-1 font-semibold text-ink">
            Sign Up <ArrowUpRight size={14} />
          </a>
        </p>

        <div className="flex flex-1 items-center justify-center py-10">
          <LoginForm />
        </div>

        <footer className="flex flex-wrap justify-between gap-2 text-[10px] text-muted">
          <p>© 2026 GharDrishti. All rights reserved.</p>
          <p className="flex gap-5">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </p>
        </footer>
      </section>
    </main>
  )
}