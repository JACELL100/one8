'use client'

interface NavigationProps {
  activeSection: string
}

export default function Navigation({ activeSection }: NavigationProps) {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'patina', label: 'Patina Lab' },
    { id: 'care', label: 'Climate Care' },
    { id: 'leather', label: 'Leather DNA' },
    { id: 'dashboard', label: 'Business Impact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6">
      <div className="mx-auto max-w-7xl rounded-full border border-white/10 bg-patina-black/70 px-5 py-3 shadow-premium backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center gap-3 text-left"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-full border border-patina-gold/25 bg-patina-gold/10 text-xs font-semibold uppercase tracking-[0.22em] text-patina-gold">
              01
            </span>
            <div>
              <div className="font-display text-xl font-semibold text-patina-ivory">
                One8 Patina Lab
              </div>
              <div className="text-[0.68rem] uppercase tracking-[0.22em] text-patina-cream/45">
                Leather intelligence
              </div>
            </div>
          </button>

          <div className="hidden items-center gap-3 md:flex">
            <div className="rounded-full border border-patina-gold/15 bg-white/[0.02] px-3 py-1.5 text-[0.68rem] uppercase tracking-[0.18em] text-patina-cream/55">
              Premium experience
            </div>

            {/* Nav Items */}
            <ul className="flex items-center gap-2 rounded-full border border-white/8 bg-white/[0.02] p-1.5">
              {navItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all duration-300 ${
                      activeSection === item.id
                        ? 'bg-patina-gold text-patina-black shadow-soft'
                        : 'text-patina-cream/70 hover:bg-white/[0.03] hover:text-patina-ivory'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  )
}
