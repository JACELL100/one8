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
    <nav className="fixed top-0 left-0 right-0 z-50 glass">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="text-2xl font-display text-gold-gradient font-bold">
            One8 Patina Lab
          </div>

          {/* Nav Items */}
          <ul className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-all duration-300 hover:text-patina-gold ${
                    activeSection === item.id
                      ? 'text-patina-gold border-b-2 border-patina-gold pb-1'
                      : 'text-patina-cream/70'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}
