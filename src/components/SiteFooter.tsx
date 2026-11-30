import { MapPin, Phone, Star } from 'lucide-react';
import { BUSINESS_INFO } from '../data/siteData';
import { formatHashForRoute, type PageRoute } from '../utils/validation';

interface SiteFooterProps {
  onNavigate: (route: PageRoute) => void;
}

export function SiteFooter({ onNavigate }: SiteFooterProps) {
  const handleNavClick = (e: React.MouseEvent, route: PageRoute) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <footer className="bg-[#111C17] text-[#E6ECE7] border-t border-[#23352C]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#25382F]">
          <div className="md:col-span-5 space-y-4">
            <a
              href={formatHashForRoute('home')}
              onClick={(e) => handleNavClick(e, 'home')}
              className="inline-block font-display text-xl font-bold tracking-tight text-white"
            >
              {BUSINESS_INFO.name}
            </a>
            <p className="text-sm leading-relaxed text-[#B4C1B8] max-w-md">
              Local residential and commercial tree care serving Wichita Falls, Burkburnett, Iowa Park, and surrounding Texoma communities.
            </p>
            <div className="flex items-center gap-2 text-sm text-[#E6ECE7]">
              <Star className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" aria-hidden="true" />
              <span className="font-mono tabular-nums font-semibold">{BUSINESS_INFO.rating}</span>
              <span className="text-[#7E8F84]" aria-hidden="true">·</span>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#B4C1B8] hover:text-white underline underline-offset-4 transition-colors"
              >
                {BUSINESS_INFO.reviewCount} Google Reviews
              </a>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Pages</h2>
            <ul className="space-y-2.5 text-sm text-[#B4C1B8]">
              <li>
                <a
                  href={formatHashForRoute('home')}
                  onClick={(e) => handleNavClick(e, 'home')}
                  className="hover:text-white transition-colors"
                >
                  Home Overview
                </a>
              </li>
              <li>
                <a
                  href={formatHashForRoute('services')}
                  onClick={(e) => handleNavClick(e, 'services')}
                  className="hover:text-white transition-colors"
                >
                  Tree Services &amp; Estimator
                </a>
              </li>
              <li>
                <a
                  href={formatHashForRoute('work')}
                  onClick={(e) => handleNavClick(e, 'work')}
                  className="hover:text-white transition-colors"
                >
                  Our Work &amp; Service Area
                </a>
              </li>
              <li>
                <a
                  href={formatHashForRoute('contact')}
                  onClick={(e) => handleNavClick(e, 'contact')}
                  className="hover:text-white transition-colors"
                >
                  Contact &amp; Free Estimate
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h2 className="font-display text-sm font-semibold text-white">Direct Contact</h2>
            <ul className="space-y-3 text-sm text-[#B4C1B8]">
              <li>
                <a
                  href={BUSINESS_INFO.telHref}
                  className="inline-flex items-center gap-2.5 text-white font-mono tabular-nums font-medium hover:text-[#F59E0B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#F59E0B]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#F59E0B] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {BUSINESS_INFO.addressLine}{' '}
                    <br />
                    {BUSINESS_INFO.cityStateZip}
                  </span>
                </a>
              </li>
              <li className="text-xs text-[#94A49B] pt-1">
                {BUSINESS_INFO.hoursPrimary}
                <span className="mx-2" aria-hidden="true">·</span>
                {BUSINESS_INFO.hoursEmergency}
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#8D9D94]">
          <p>© {new Date().getFullYear()} {BUSINESS_INFO.name}. All rights reserved.</p>
          <p>Wichita Falls, TX · Tree Removal, Pruning, Stump Grinding &amp; Storm Cleanup</p>
        </div>
      </div>
    </footer>
  );
}
