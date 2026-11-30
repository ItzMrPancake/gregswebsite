import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { formatHashForRoute, type PageRoute } from '../utils/validation';

interface SiteHeaderProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: Array<{ route: PageRoute; label: string }> = [
  { route: 'home', label: 'Home' },
  { route: 'services', label: 'Services' },
  { route: 'work', label: 'Our Work' },
  { route: 'contact', label: 'Contact' },
];

export function SiteHeader({ currentRoute, onNavigate }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(route);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F7F8F6]/95 backdrop-blur-sm border-b border-[#DCE2DC]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href={formatHashForRoute('home')}
          onClick={(e) => handleNavClick(e, 'home')}
          className="font-display text-lg font-bold tracking-tight text-[#111C17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E]"
        >
          {BUSINESS_INFO.name}
        </a>

        {/* Zone 2: 4 single-line text nav links */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={formatHashForRoute(item.route)}
                onClick={(e) => handleNavClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4D3E] ${
                  isActive
                    ? 'text-[#1B4D3E] underline decoration-2 underline-offset-8 decoration-[#D97706]'
                    : 'text-[#44524B] hover:text-[#111C17] hover:underline hover:underline-offset-8 hover:decoration-[#DCE2DC]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={formatHashForRoute('contact')}
            onClick={(e) => handleNavClick(e, 'contact')}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D97706]"
          >
            Free Estimate
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE2DC] bg-white text-[#111C17] hover:bg-[#EDF1ED] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" aria-hidden="true" /> : <Menu className="w-5 h-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-menu"
          aria-label="Mobile Navigation"
          className="md:hidden border-t border-[#DCE2DC] bg-white px-4 py-4 space-y-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = currentRoute === item.route;
            return (
              <a
                key={item.route}
                href={formatHashForRoute(item.route)}
                onClick={(e) => handleNavClick(e, item.route)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? 'bg-[#EDF3EF] text-[#1B4D3E]'
                    : 'text-[#313D37] hover:bg-[#F7F8F6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-2 border-t border-[#E6ECE7]">
            <a
              href={formatHashForRoute('contact')}
              onClick={(e) => handleNavClick(e, 'contact')}
              className="flex w-full items-center justify-center px-4 py-3 text-sm font-semibold text-white bg-[#1B4D3E] hover:bg-[#143B2F] rounded-lg transition-colors"
            >
              Free Estimate
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
